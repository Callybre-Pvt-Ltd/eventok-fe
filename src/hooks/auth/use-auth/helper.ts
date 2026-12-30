import { useClerk, useAuth as useClerkAuth } from '@clerk/react';
import { useSignIn, useSignUp } from '@clerk/react/legacy';
import {
  createContext,
  createElement,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useRef,
  useState,
  type ReactNode,
} from 'react';
import { ApiError, setAuthTokenProvider, warmUpApi } from '@/api/client';
import { ROUTES } from '@/constants/routes';
import i18n from '@/i18n';
import { withNextPath } from '@/utils/auth/auth-return';
import {
  consumePendingProfileDraft,
  peekAuthIntent,
  setAuthIntent,
  setPendingProfileDraft,
} from '@/utils/auth/post-auth';
import { authService } from '@/services';
import type { Session } from '@/types';

export interface RegisterPayload {
  email: string;
  password: string;
  name?: string;
  phone?: string;
  role: 'customer' | 'vendor';
}

export interface SessionResult {
  error: string | null;
  session?: Session | null;
}

/** `needsCode`: Clerk wants an email code before it trusts this device or completes first factor. */
export interface LoginResult extends SessionResult {
  needsCode?: boolean;
}

export interface RegisterResult extends SessionResult {
  needsVerification?: boolean;
}

interface AuthContextValue {
  session: Session | null;
  isLoading: boolean;
  clerkLoaded: boolean;
  isSignedIn: boolean;
  /** Clerk is signed in but the EventOK profile could not be loaded. */
  sessionFailed: boolean;
  sessionError: string | null;
  login: (email: string, password: string) => Promise<LoginResult>;
  resendLoginCode: () => Promise<string | null>;
  verifyLoginCode: (code: string) => Promise<SessionResult>;
  logout: () => Promise<void>;
  register: (payload: RegisterPayload) => Promise<RegisterResult>;
  resendRegistrationCode: () => Promise<string | null>;
  verifyRegistration: (code: string) => Promise<SessionResult>;
  signInWithGoogle: (nextPath?: string | null) => Promise<string | null>;
  refreshSession: () => Promise<Session | null>;
  /** Signs in with the session Clerk created (e.g. after a password reset). */
  activateSession: (sessionId: string) => Promise<SessionResult>;
}

const AuthContext = createContext<AuthContextValue | null>(null);

const absoluteUrl = (path: string) => {
  if (typeof window === 'undefined') return path;
  return new URL(path, window.location.origin).toString();
};

const clerkErrorCode = (error: unknown): string | null => {
  if (error && typeof error === 'object' && 'errors' in error) {
    const errors = (error as { errors?: { code?: string }[] }).errors;
    return errors?.[0]?.code ?? null;
  }
  return null;
};

const clerkError = (error: unknown): string => {
  if (error && typeof error === 'object' && 'errors' in error) {
    const errors = (
      error as { errors?: { longMessage?: string; message?: string }[] }
    ).errors;
    return (
      errors?.[0]?.longMessage ??
      errors?.[0]?.message ??
      'Authentication failed'
    );
  }
  return error instanceof Error ? error.message : 'Authentication failed';
};

const isPermanentAuthRejection = (error: ApiError): boolean => {
  const msg = error.message.toLowerCase();
  return (
    msg.includes('not permitted') ||
    msg.includes('suspended') ||
    msg.includes('deactivated') ||
    msg.includes('verified') ||
    msg.includes('disabled')
  );
};

export function AuthProvider({ children }: { children: ReactNode }) {
  const clerk = useClerkAuth();
  const clerkApi = useClerk();
  const { isLoaded: signInLoaded, signIn } = useSignIn();
  const { isLoaded: signUpLoaded, signUp } = useSignUp();
  const [session, setSession] = useState<Session | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [sessionFailed, setSessionFailed] = useState(false);
  const [sessionError, setSessionError] = useState<string | null>(null);
  const sessionInflight = useRef<Promise<Session | null> | null>(null);
  const lastSessionErrorRef = useRef<string | null>(null);
  const pendingFactorRef = useRef<{
    kind: 'first' | 'second';
    emailAddressId: string;
  } | null>(null);
  const clerkLoaded = clerk.isLoaded;
  const clerkSignedIn = Boolean(clerk.isSignedIn);
  const getToken = clerk.getToken;

  const resolveToken = useCallback(
    async (opts?: { skipCache?: boolean }) => {
      const hookToken = await getToken(opts);
      if (hookToken) return hookToken;
      if (clerkApi.session) {
        return clerkApi.session.getToken(opts);
      }
      return null;
    },
    [clerkApi, getToken],
  );

  useEffect(() => {
    setAuthTokenProvider(resolveToken);
  }, [resolveToken]);

  useEffect(() => {
    void warmUpApi();
  }, []);

  const refreshSession = useCallback(async (): Promise<Session | null> => {
    if (!clerkLoaded) return null;
    if (sessionInflight.current) return sessionInflight.current;

    const run = async (): Promise<Session | null> => {
      setSessionFailed(false);
      setSessionError(null);
      lastSessionErrorRef.current = null;

      const load = async (skipCache = false) => {
        const token = await resolveToken(
          skipCache ? { skipCache: true } : undefined,
        );
        if (!token) return { kind: 'signed_out' as const };
        try {
          const next = await authService.getSession();
          return { kind: 'ok' as const, next };
        } catch (error) {
          if (
            error instanceof ApiError &&
            error.code === 'ONBOARDING_REQUIRED'
          ) {
            return { kind: 'onboarding' as const };
          }
          if (error instanceof ApiError && error.status === 401) {
            return { kind: 'unauthorized' as const, error };
          }
          throw error;
        }
      };

      try {
        let result = await load(false);

        // One brief retry handles fresh OAuth/sign-in session propagation without stalling
        // permanent account blocks (e.g., suspended/deactivated users or bad credentials).
        if (
          result.kind === 'unauthorized' &&
          !isPermanentAuthRejection(result.error)
        ) {
          await new Promise(resolve => setTimeout(resolve, 400));
          result = await load(true);
        }

        if (result.kind === 'signed_out') {
          setSession(null);
          return null;
        }
        if (result.kind === 'onboarding') {
          const pendingProfile = consumePendingProfileDraft();
          const provisioned = await authService.onboard(pendingProfile ?? {});
          setSession(provisioned);
          return provisioned;
        }
        if (result.kind === 'unauthorized') {
          setSession(null);
          setSessionFailed(true);
          const reason =
            typeof result.error.details?.reason === 'string'
              ? result.error.details.reason
              : null;
          const msg =
            reason === 'TOKEN_EXPIRED'
              ? i18n.t('auth.openAccountFailed')
              : result.error.message || 'Authentication failed';
          lastSessionErrorRef.current = msg;
          setSessionError(msg);
          console.error('Session refresh unauthorized:', msg, reason ?? '');
          return null;
        }

        const pendingProfile = consumePendingProfileDraft();
        if (pendingProfile?.phone || pendingProfile?.fullName) {
          const needsPhone =
            Boolean(pendingProfile.phone) &&
            result.next.user.phone !== pendingProfile.phone;
          const needsName = Boolean(pendingProfile.fullName);
          if (needsPhone || needsName) {
            try {
              const provisioned = await authService.onboard({
                phone: pendingProfile.phone,
                fullName: pendingProfile.fullName,
              });
              setSession(provisioned);
              return provisioned;
            } catch {
              // Keep authenticated session if profile backfill transiently fails.
            }
          }
        }

        setSession(result.next);
        return result.next;
      } catch (error) {
        const msg =
          error instanceof Error ? error.message : 'Unable to reach EventOK';
        console.error('Session refresh failed:', error);
        setSession(null);
        setSessionFailed(true);
        lastSessionErrorRef.current = msg;
        setSessionError(msg);
        return null;
      }
    };

    sessionInflight.current = run().finally(() => {
      sessionInflight.current = null;
    });
    return sessionInflight.current;
  }, [clerkLoaded, resolveToken]);

  useEffect(() => {
    if (!clerkLoaded) return;
    if (!clerkSignedIn) {
      setSession(null);
      setSessionFailed(false);
      setSessionError(null);
      setIsLoading(false);
      return;
    }
    let cancelled = false;
    setIsLoading(true);
    void refreshSession().finally(() => {
      if (!cancelled) setIsLoading(false);
    });
    return () => {
      cancelled = true;
    };
    // Intentionally omit refreshSession — only re-run on Clerk auth flips.
    // eslint-disable-next-line react-hooks/exhaustive-deps -- auth-state gated
  }, [clerkLoaded, clerkSignedIn]);

  const activateSession = useCallback(
    async (sessionId: string): Promise<SessionResult> => {
      try {
        setIsLoading(true);
        await clerkApi.setActive({ session: sessionId });
        const next = await refreshSession();
        if (!next) {
          return {
            error:
              lastSessionErrorRef.current ??
              'We could not open your account. Please try again.',
            session: null,
          };
        }
        pendingFactorRef.current = null;
        return { error: null, session: next };
      } catch (error) {
        return { error: clerkError(error), session: null };
      } finally {
        setIsLoading(false);
      }
    },
    [clerkApi, refreshSession],
  );

  const handleSignInNextStep = useCallback(
    async (
      result: NonNullable<typeof signIn> extends never
        ? never
        : Awaited<ReturnType<NonNullable<typeof signIn>['create']>>,
      password: string,
      allowFirstFactorRetry: boolean,
    ): Promise<LoginResult> => {
      if (result.status === 'complete' && result.createdSessionId) {
        return activateSession(result.createdSessionId);
      }

      if (result.status === 'needs_first_factor' && signIn) {
        const hasPassword = result.supportedFirstFactors?.some(
          factor => factor.strategy === 'password',
        );
        if (allowFirstFactorRetry && hasPassword && password) {
          const passwordAttempt = await signIn.attemptFirstFactor({
            strategy: 'password',
            password,
          });
          return handleSignInNextStep(passwordAttempt, password, false);
        }
        const emailFirst = result.supportedFirstFactors?.find(
          factor => factor.strategy === 'email_code',
        );
        if (
          emailFirst &&
          'emailAddressId' in emailFirst &&
          typeof emailFirst.emailAddressId === 'string'
        ) {
          await signIn.prepareFirstFactor({
            strategy: 'email_code',
            emailAddressId: emailFirst.emailAddressId,
          });
          pendingFactorRef.current = {
            kind: 'first',
            emailAddressId: emailFirst.emailAddressId,
          };
          return { error: null, needsCode: true };
        }
      }

      // New-device check (Device Trust) or email MFA: confirm with an email code.
      const emailFactor = result.supportedSecondFactors?.find(
        factor => factor.strategy === 'email_code',
      );
      if (
        signIn &&
        (result.status === 'needs_client_trust' ||
          result.status === 'needs_second_factor') &&
        emailFactor &&
        'emailAddressId' in emailFactor &&
        typeof emailFactor.emailAddressId === 'string'
      ) {
        await signIn.prepareSecondFactor({
          strategy: 'email_code',
          emailAddressId: emailFactor.emailAddressId,
        });
        pendingFactorRef.current = {
          kind: 'second',
          emailAddressId: emailFactor.emailAddressId,
        };
        return { error: null, needsCode: true };
      }

      return { error: 'Additional sign-in verification is required' };
    },
    [activateSession, signIn],
  );

  const login = useCallback(
    async (email: string, password: string): Promise<LoginResult> => {
      if (!signInLoaded || !signIn)
        return { error: i18n.t('auth.stillLoading') };
      const cleanEmail = email.trim();
      const attempt = () => signIn.create({ identifier: cleanEmail, password });
      try {
        let result;
        try {
          result = await attempt();
        } catch (err) {
          if (clerkErrorCode(err) !== 'session_exists') throw err;
          await clerkApi.signOut();
          authService.clearLocalState();
          setSession(null);
          result = await attempt();
        }
        return await handleSignInNextStep(result, password, true);
      } catch (error) {
        return { error: clerkError(error) };
      }
    },
    [clerkApi, handleSignInNextStep, signIn, signInLoaded],
  );

  const resendLoginCode = useCallback(async (): Promise<string | null> => {
    if (!signInLoaded || !signIn || !pendingFactorRef.current) {
      return 'Unable to resend code. Please go back and sign in again.';
    }
    try {
      const pending = pendingFactorRef.current;
      if (pending.kind === 'first') {
        await signIn.prepareFirstFactor({
          strategy: 'email_code',
          emailAddressId: pending.emailAddressId,
        });
      } else {
        await signIn.prepareSecondFactor({
          strategy: 'email_code',
          emailAddressId: pending.emailAddressId,
        });
      }
      return null;
    } catch (error) {
      return clerkError(error);
    }
  }, [signIn, signInLoaded]);

  const verifyLoginCode = useCallback(
    async (code: string): Promise<SessionResult> => {
      if (!signInLoaded || !signIn) {
        return { error: i18n.t('auth.stillLoading') };
      }
      try {
        const cleanCode = code.trim();
        const result =
          pendingFactorRef.current?.kind === 'first'
            ? await signIn.attemptFirstFactor({
                strategy: 'email_code',
                code: cleanCode,
              })
            : await signIn.attemptSecondFactor({
                strategy: 'email_code',
                code: cleanCode,
              });
        if (result.status !== 'complete' || !result.createdSessionId) {
          return { error: 'Verification is incomplete' };
        }
        return await activateSession(result.createdSessionId);
      } catch (error) {
        return { error: clerkError(error) };
      }
    },
    [activateSession, signIn, signInLoaded],
  );

  const register = useCallback(
    async (payload: RegisterPayload): Promise<RegisterResult> => {
      if (!signUpLoaded || !signUp) {
        return { error: i18n.t('auth.stillLoading') };
      }
      setAuthIntent(payload.role === 'vendor' ? 'vendor' : 'customer');
      const saveDraft = () =>
        setPendingProfileDraft({
          phone: payload.phone,
          fullName: payload.name,
        });
      saveDraft();
      const [firstName, ...rest] = (payload.name ?? '').trim().split(/\s+/);
      const createSignUp = () =>
        signUp.create({
          emailAddress: payload.email.trim(),
          password: payload.password,
          firstName: firstName || undefined,
          lastName: rest.join(' ') || undefined,
          unsafeMetadata: {
            eventok_role: payload.role === 'vendor' ? 'VENDOR' : 'CLIENT',
          },
        });
      try {
        let result;
        try {
          result = await createSignUp();
        } catch (err) {
          if (clerkErrorCode(err) !== 'session_exists') throw err;
          await clerkApi.signOut();
          authService.clearLocalState();
          setAuthIntent(payload.role === 'vendor' ? 'vendor' : 'customer');
          saveDraft();
          setSession(null);
          result = await createSignUp();
        }
        if (result.status === 'complete' && result.createdSessionId) {
          const activated = await activateSession(result.createdSessionId);
          return { ...activated, needsVerification: false };
        }
        await signUp.prepareEmailAddressVerification({
          strategy: 'email_code',
        });
        return { error: null, needsVerification: true };
      } catch (error) {
        return { error: clerkError(error) };
      }
    },
    [activateSession, clerkApi, signUp, signUpLoaded],
  );

  const resendRegistrationCode = useCallback(async () => {
    if (!signUpLoaded || !signUp) return i18n.t('auth.stillLoading');
    try {
      await signUp.prepareEmailAddressVerification({ strategy: 'email_code' });
      return null;
    } catch (error) {
      return clerkError(error);
    }
  }, [signUp, signUpLoaded]);

  const verifyRegistration = useCallback(
    async (code: string): Promise<SessionResult> => {
      if (!signUpLoaded || !signUp) {
        return { error: i18n.t('auth.stillLoading') };
      }
      try {
        const result = await signUp.attemptEmailAddressVerification({
          code: code.trim(),
        });
        if (result.status !== 'complete' || !result.createdSessionId) {
          return { error: 'Email verification is incomplete' };
        }
        return await activateSession(result.createdSessionId);
      } catch (error) {
        return { error: clerkError(error) };
      }
    },
    [activateSession, signUp, signUpLoaded],
  );

  const signInWithGoogle = useCallback(
    async (nextPath?: string | null) => {
      if (!signUpLoaded || !signUp) return i18n.t('auth.stillLoading');
      const redirect = () =>
        signUp.authenticateWithRedirect({
          strategy: 'oauth_google',
          redirectUrl: absoluteUrl(withNextPath(ROUTES.SSO_CALLBACK, nextPath)),
          redirectUrlComplete: absoluteUrl(
            withNextPath(ROUTES.AUTH_CONTINUE, nextPath),
          ),
          unsafeMetadata: {
            eventok_role: peekAuthIntent() === 'vendor' ? 'VENDOR' : 'CLIENT',
          },
        });
      try {
        // The destination rides along in the completion URL, so it survives the
        // full-page round trip out to Google and back.
        try {
          await redirect();
        } catch (err) {
          if (clerkErrorCode(err) !== 'session_exists') throw err;
          await clerkApi.signOut();
          authService.clearLocalState();
          setSession(null);
          await redirect();
        }
        return null;
      } catch (error) {
        return clerkError(error);
      }
    },
    [clerkApi, signUp, signUpLoaded],
  );

  const logout = useCallback(async () => {
    await clerk.signOut();
    authService.clearLocalState();
    pendingFactorRef.current = null;
    setSession(null);
    setSessionFailed(false);
    setSessionError(null);
  }, [clerk]);

  const value = useMemo(
    () => ({
      session,
      isLoading: isLoading || !clerkLoaded,
      clerkLoaded,
      isSignedIn: clerkSignedIn,
      sessionFailed,
      sessionError,
      login,
      resendLoginCode,
      verifyLoginCode,
      logout,
      register,
      resendRegistrationCode,
      verifyRegistration,
      signInWithGoogle,
      refreshSession,
      activateSession,
    }),
    [
      activateSession,
      clerkLoaded,
      clerkSignedIn,
      isLoading,
      login,
      logout,
      refreshSession,
      register,
      resendLoginCode,
      resendRegistrationCode,
      session,
      sessionError,
      sessionFailed,
      signInWithGoogle,
      verifyLoginCode,
      verifyRegistration,
    ],
  );

  return createElement(AuthContext.Provider, { value }, children);
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (!context) throw new Error('useAuth must be used within AuthProvider');
  return context;
}
