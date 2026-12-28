import { useCallback, useEffect, useRef, useState } from 'react';
import { message } from 'antd';
import { useTranslation } from 'react-i18next';
import { useLocation, useNavigate } from 'react-router-dom';
import { readNextPath, withNextPath } from '@/utils/auth/auth-return';
import { useAuth } from '@/hooks/auth/use-auth';
import { PASSWORD_MIN_LENGTH } from '@/constants/auth';
import { ROUTES } from '@/constants/routes';
import { useTheme } from '@/theme';
import type { UserRole } from '@/types';
import {
  getSafeReturnPath,
  isValidPhoneInput,
  needsMobileCollection,
  normalizeIndianOrE164Phone,
  setAuthIntent,
  setPendingVendorDraft,
} from '@/utils/auth/post-auth';
import { authService } from '@/services/authService';
import { vendorService } from '@/services/vendorService';

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export interface FormDraft {
  name: string;
  email: string;
  password: string;
  confirmPassword: string;
  businessName: string;
  phone: string;
  city: string;
}

export type RegisterStage = 'form' | 'verify' | 'verify_phone' | 'success';

const validateDraft = (
  draft: FormDraft,
  t: (key: string) => string,
): string | null => {
  if (
    !draft.name.trim() ||
    !draft.email.trim() ||
    !draft.phone.trim() ||
    !draft.password
  ) {
    return t('auth.fillCustomerFields');
  }
  if (draft.name.trim().length < 2) {
    return t('auth.fullNameRequired');
  }
  if (!EMAIL_REGEX.test(draft.email.trim())) {
    return t('auth.invalidEmail');
  }
  if (!isValidPhoneInput(draft.phone)) {
    return t('auth.invalidPhone');
  }
  if (draft.password.length < PASSWORD_MIN_LENGTH) {
    return t('auth.passwordTooShort');
  }
  if (draft.password !== draft.confirmPassword) {
    return t('auth.passwordMismatch');
  }
  return null;
};

export function useRegisterPage() {
  const { t } = useTranslation();
  const { palette } = useTheme();
  const {
    register,
    resendRegistrationCode,
    verifyRegistration,
    session,
    isSignedIn,
    refreshSession,
  } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();
  const nextPath = readNextPath(location.search);
  const isLoggedIn = Boolean(isSignedIn && session?.user);
  const hasVendorProfile = Boolean(session?.user?.vendorId);
  const existingVendorStatus = session?.user?.vendorStatus;
  const requestedRole = (location.state as { role?: UserRole } | null)?.role;
  const initialRole: UserRole =
    requestedRole === 'vendor' || isLoggedIn ? 'vendor' : 'customer';

  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);
  const [role, setRole] = useState<UserRole>(initialRole);
  const [step, setStep] = useState(
    isLoggedIn && requestedRole === 'vendor' && !hasVendorProfile ? 2 : 1,
  );
  const [stage, setStage] = useState<RegisterStage>('form');
  const [mobilePendingOtp, setMobilePendingOtp] = useState(false);
  const justSignedUpRef = useRef(false);
  const [draft, setDraft] = useState<FormDraft>({
    name: session?.user?.name || '',
    email: session?.user?.email || '',
    password: '',
    confirmPassword: '',
    businessName: '',
    phone: session?.user?.phone || '',
    city: session?.user?.city || '',
  });
  const [verificationCode, setVerificationCode] = useState('');

  // Keep draft in sync if session loads asynchronously for already-signed-in users.
  useEffect(() => {
    if (session?.user) {
      if (!justSignedUpRef.current && stage === 'form') {
        setRole(prev => (prev === 'customer' && isSignedIn ? 'vendor' : prev));
      }
      setDraft(prev => ({
        ...prev,
        name: prev.name || session.user.name || '',
        email: prev.email || session.user.email || '',
        phone: prev.phone || session.user.phone || '',
        city: prev.city || session.user.city || '',
      }));
    }
  }, [isSignedIn, session?.user, stage]);

  // Redirect signed-in users missing a mobile number away from /register until phone is saved.
  useEffect(() => {
    if (
      stage === 'form' &&
      !justSignedUpRef.current &&
      session?.user &&
      needsMobileCollection(session.user)
    ) {
      navigate(withNextPath(ROUTES.COMPLETE_PROFILE, ROUTES.REGISTER), {
        replace: true,
      });
    }
  }, [navigate, session?.user, stage]);

  // Google sign-up reads this selection before redirecting to Clerk.
  useEffect(() => {
    setAuthIntent(role === 'vendor' ? 'vendor' : 'customer');
  }, [role]);

  const totalSteps = isLoggedIn
    ? role === 'vendor'
      ? 2
      : 1
    : role === 'vendor'
    ? 3
    : 2;

  const nextStep = () => {
    setError(null);
    setStep(s => Math.min(s + 1, totalSteps));
  };
  const prevStep = () => {
    setError(null);
    setStep(s => Math.max(s - 1, 1));
  };

  const updateDraft = (partial: Partial<FormDraft>) =>
    setDraft(d => ({ ...d, ...partial }));

  const finalizePostEmailVerification = useCallback(
    async (
      activeUser:
        | { phone?: string; phoneVerified?: boolean }
        | null
        | undefined,
    ) => {
      const normalizedPhone = normalizeIndianOrE164Phone(draft.phone);
      const cleanName = draft.name.trim();
      let latestPhoneVerified = Boolean(activeUser?.phoneVerified);

      if (normalizedPhone && activeUser?.phone !== normalizedPhone) {
        const updateRes = await authService.updateMe({
          full_name: cleanName || undefined,
          phone: normalizedPhone,
        });
        if (updateRes.error || !updateRes.data) {
          setError(updateRes.error ?? t('common.error'));
          if (activeUser) {
            setStage('verify_phone');
          }
          return;
        }
        latestPhoneVerified = Boolean(updateRes.data.phoneVerified);
        await refreshSession();
      }

      if (latestPhoneVerified) {
        setMobilePendingOtp(false);
        setStage('success');
        return;
      }

      const statusRes = await authService.getPhoneVerificationStatus();
      if (statusRes.data?.sms_configured) {
        setStage('verify_phone');
        return;
      }

      setMobilePendingOtp(true);
      setStage('success');
    },
    [draft.name, draft.phone, refreshSession, t],
  );

  const submitRegistration = useCallback(async () => {
    if (isLoggedIn && role === 'vendor') {
      if (hasVendorProfile) {
        setError(
          'You already have a vendor profile associated with this account.',
        );
        return;
      }
      const businessName = draft.businessName.trim();
      if (!businessName) {
        setError('Please enter your business name');
        return;
      }
      setLoading(true);
      setError(null);
      const formattedPhone = draft.phone.trim()
        ? normalizeIndianOrE164Phone(draft.phone)
        : undefined;
      const res = await vendorService.createProfile({
        business_name: businessName,
        owner_name: draft.name.trim() || session?.user?.name || undefined,
        mobile_number: formattedPhone,
        city: draft.city.trim() || undefined,
      });
      if (res.error || !res.data) {
        setLoading(false);
        setError(res.error || 'Failed to create vendor profile');
        return;
      }
      await refreshSession();
      setLoading(false);
      setStage('success');
      return;
    }

    const invalid = validateDraft(draft, t);
    if (invalid) {
      setError(invalid);
      return;
    }
    const formattedPhone = normalizeIndianOrE164Phone(draft.phone);
    justSignedUpRef.current = true;
    if (role === 'vendor') {
      setPendingVendorDraft({
        businessName: draft.businessName.trim() || draft.name.trim(),
        phone: formattedPhone || undefined,
        city: draft.city.trim() || undefined,
      });
    } else {
      setPendingVendorDraft(null);
    }
    setLoading(true);
    setError(null);
    const result = await register({
      name: draft.name.trim(),
      email: draft.email,
      phone: formattedPhone,
      password: draft.password,
      role: role === 'vendor' ? 'vendor' : 'customer',
    });
    setLoading(false);
    if (result.error) {
      justSignedUpRef.current = false;
      setError(result.error);
      return;
    }
    if (result.needsVerification) {
      setStage('verify');
      return;
    }
    await finalizePostEmailVerification(result.session?.user);
  }, [
    draft,
    finalizePostEmailVerification,
    hasVendorProfile,
    isLoggedIn,
    refreshSession,
    register,
    role,
    session?.user,
    t,
  ]);

  const continueFromDetails = () => {
    if (isLoggedIn && role === 'vendor') {
      void submitRegistration();
      return;
    }
    const invalid = validateDraft(draft, t);
    if (invalid) {
      setError(invalid);
      return;
    }
    if (role === 'vendor') nextStep();
    else void submitRegistration();
  };

  const submitVerification = useCallback(async () => {
    setLoading(true);
    setError(null);
    const result = await verifyRegistration(verificationCode);
    if (result.error) {
      setLoading(false);
      setError(result.error);
      return;
    }
    await finalizePostEmailVerification(result.session?.user);
    setLoading(false);
  }, [finalizePostEmailVerification, verificationCode, verifyRegistration]);

  const handlePhoneVerified = useCallback(async () => {
    await refreshSession();
    setMobilePendingOtp(false);
    setStage('success');
  }, [refreshSession]);

  const handleSkipPhoneOtp = useCallback(async () => {
    await refreshSession();
    setMobilePendingOtp(true);
    setStage('success');
  }, [refreshSession]);

  const resendCode = useCallback(async () => {
    setError(null);
    const err = await resendRegistrationCode();
    if (err) setError(err);
    else message.success(t('auth.codeResent'));
  }, [resendRegistrationCode, t]);

  const changeEmail = () => {
    setError(null);
    setVerificationCode('');
    setStage('form');
  };

  const finish = () => {
    if (isLoggedIn && role === 'vendor') {
      navigate(withNextPath(ROUTES.VENDOR_DASHBOARD, nextPath), {
        replace: true,
      });
      return;
    }
    if (session?.user) {
      if (nextPath) {
        navigate(
          getSafeReturnPath(
            nextPath,
            session.user.role,
            session.user.vendorStatus,
            session.user.vendorId,
          ),
          { replace: true },
        );
        return;
      }
      navigate(
        role === 'vendor' || session.user.vendorId
          ? ROUTES.VENDOR_DASHBOARD
          : ROUTES.CUSTOMER_DASHBOARD,
        { replace: true },
      );
      return;
    }
    navigate(withNextPath(ROUTES.AUTH_CONTINUE, nextPath), { replace: true });
  };

  return {
    palette,
    error,
    loading,
    role,
    setRole,
    step,
    totalSteps,
    nextStep,
    prevStep,
    draft,
    updateDraft,
    continueFromDetails,
    submitRegistration,
    stage,
    mobilePendingOtp,
    verificationCode,
    setVerificationCode,
    submitVerification,
    handlePhoneVerified,
    handleSkipPhoneOtp,
    resendCode,
    changeEmail,
    finish,
    isLoggedIn,
    hasVendorProfile,
    existingVendorStatus,
    sessionUser: session?.user,
    nextPath,
    navigate,
  };
}
