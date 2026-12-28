import { useCallback, useEffect, useState } from 'react';
import { message } from 'antd';
import { useTranslation } from 'react-i18next';
import { useNavigate, useLocation } from 'react-router-dom';
import { useAuth } from '@/hooks/auth/use-auth';
import { ROUTES } from '@/constants/routes';
import { useTheme } from '@/theme';
import { readNextPath, withNextPath } from '@/utils/auth/auth-return';
import {
  getSafeReturnPath,
  needsMobileCollection,
  setAuthIntent,
} from '@/utils/auth/post-auth';
import type { Session } from '@/types';

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export function useLoginPage() {
  const { t } = useTranslation();
  const { palette } = useTheme();
  const {
    login,
    resendLoginCode,
    verifyLoginCode,
    session,
    isLoading,
    clerkLoaded,
    isSignedIn,
    sessionFailed,
    sessionError,
    refreshSession,
    logout,
  } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();
  // Destination carried in the URL, e.g. /login?next=/checkout.
  const nextPath = readNextPath(location.search);
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);
  const [needsCode, setNeedsCode] = useState(false);
  const [code, setCode] = useState('');

  // Arriving on login sets customer intent for brand-new signups if none applies;
  // existing vendor/admin accounts always resolve from PostgreSQL on `/auth/me`.
  useEffect(() => {
    setAuthIntent('customer');
  }, []);

  const redirectForSession = useCallback(
    (activeSession: Session) => {
      const from =
        nextPath ??
        (location.state as { from?: { pathname: string } })?.from?.pathname;
      if (needsMobileCollection(activeSession.user)) {
        navigate(withNextPath(ROUTES.COMPLETE_PROFILE, from), {
          replace: true,
        });
        return;
      }
      navigate(
        getSafeReturnPath(
          from,
          activeSession.user.role,
          activeSession.user.vendorStatus,
        ),
        { replace: true },
      );
    },
    [location.state, navigate, nextPath],
  );

  useEffect(() => {
    if (isLoading || loading || !session) return;
    redirectForSession(session);
  }, [isLoading, loading, redirectForSession, session]);

  const finish = useCallback(
    (activeSession?: Session | null) => {
      if (activeSession) {
        redirectForSession(activeSession);
        return;
      }
      navigate(withNextPath(ROUTES.AUTH_CONTINUE, nextPath), { replace: true });
    },
    [navigate, nextPath, redirectForSession],
  );

  const onSubmit = useCallback(
    async (email: string, password: string) => {
      const cleanEmail = email.trim();
      if (!EMAIL_REGEX.test(cleanEmail)) {
        setError(t('auth.invalidEmail'));
        return;
      }
      if (!password) {
        setError(t('auth.invalidCredentials'));
        return;
      }
      setLoading(true);
      setError(null);
      const result = await login(cleanEmail, password);
      setLoading(false);
      if (result.error) {
        setError(result.error);
        return;
      }
      if (result.needsCode) {
        setNeedsCode(true);
        return;
      }
      finish(result.session);
    },
    [finish, login, t],
  );

  const onVerifyCode = useCallback(async () => {
    setLoading(true);
    setError(null);
    const result = await verifyLoginCode(code);
    setLoading(false);
    if (result.error) {
      setError(result.error);
      return;
    }
    finish(result.session);
  }, [code, finish, verifyLoginCode]);

  const onResendCode = useCallback(async () => {
    setError(null);
    const err = await resendLoginCode();
    if (err) setError(err);
    else message.success(t('auth.codeResent'));
  }, [resendLoginCode, t]);

  const cancelCode = () => {
    setNeedsCode(false);
    setCode('');
    setError(null);
  };

  return {
    palette,
    error,
    loading,
    clerkLoaded,
    hasStaleSessionError: isSignedIn && sessionFailed && !session,
    sessionError,
    onRetrySession: () => {
      setError(null);
      void refreshSession();
    },
    onSignOut: () => {
      setError(null);
      void logout();
    },
    nextPath,
    onSubmit,
    needsCode,
    code,
    setCode,
    onVerifyCode,
    onResendCode,
    cancelCode,
  };
}
