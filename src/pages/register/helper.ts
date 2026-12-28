import { useCallback, useEffect, useState } from 'react';
import { message } from 'antd';
import { useTranslation } from 'react-i18next';
import { useNavigate, useSearchParams } from 'react-router-dom';
import { PASSWORD_MIN_LENGTH } from '@/constants/auth';
import { ROUTES } from '@/constants/routes';
import { useAuth } from '@/hooks/auth/use-auth';
import { authService } from '@/services/authService';
import { useTheme } from '@/theme';
import {
  NEXT_PARAM,
  readNextPath,
  withNextPath,
} from '@/utils/auth/auth-return';
import {
  isValidPhoneInput,
  normalizeIndianOrE164Phone,
  setAuthIntent,
} from '@/utils/auth/post-auth';

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

interface FormDraft {
  name: string;
  email: string;
  password: string;
  phone: string;
}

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
  return null;
};

export function useRegisterPage() {
  const { t } = useTranslation();
  const { palette } = useTheme();
  const {
    register,
    resendRegistrationCode,
    verifyRegistration,
    refreshSession,
    isSignedIn,
  } = useAuth();
  const navigate = useNavigate();
  const [searchParams, setSearchParams] = useSearchParams();
  const nextPath = readNextPath(searchParams.toString());
  // Applying as a vendor is simply a destination: everyone creates the same account, then
  // continues to the application. Keeping it in the URL makes it survive Google sign-up.
  const isVendor = nextPath === ROUTES.BECOME_VENDOR;

  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);
  const [verifying, setVerifying] = useState(false);
  const [verifyPhone, setVerifyPhone] = useState(false);
  const [flowActive, setFlowActive] = useState(false);
  const [draft, setDraft] = useState<FormDraft>({
    name: '',
    email: '',
    password: '',
    phone: '',
  });
  const [verificationCode, setVerificationCode] = useState('');

  useEffect(() => setAuthIntent('customer'), []);

  const setIsVendor = (vendor: boolean) =>
    setSearchParams(vendor ? { [NEXT_PARAM]: ROUTES.BECOME_VENDOR } : {}, {
      replace: true,
    });

  const continuePath = withNextPath(ROUTES.AUTH_CONTINUE, nextPath);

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
            setVerifying(false);
            setVerifyPhone(true);
          }
          return;
        }
        latestPhoneVerified = Boolean(updateRes.data.phoneVerified);
        await refreshSession();
      }

      if (latestPhoneVerified) {
        setFlowActive(false);
        navigate(continuePath, { replace: true });
        return;
      }

      const statusRes = await authService.getPhoneVerificationStatus();
      if (statusRes.data?.sms_configured) {
        setVerifying(false);
        setVerifyPhone(true);
        return;
      }

      message.success(t('auth.registerSuccessMobilePending'));
      setFlowActive(false);
      navigate(continuePath, { replace: true });
    },
    [continuePath, draft.name, draft.phone, navigate, refreshSession, t],
  );

  const submit = async () => {
    const invalid = validateDraft(draft, t);
    if (invalid) {
      setError(invalid);
      return;
    }
    const formattedPhone = normalizeIndianOrE164Phone(draft.phone);
    setFlowActive(true);
    setLoading(true);
    setError(null);
    const result = await register({
      name: draft.name.trim(),
      email: draft.email,
      phone: formattedPhone,
      password: draft.password,
      role: 'customer',
    });
    setLoading(false);
    if (result.error) {
      setFlowActive(false);
      setError(result.error);
    } else if (result.needsVerification) {
      setVerifying(true);
    } else {
      await finalizePostEmailVerification(result.session?.user);
    }
  };

  const submitVerification = async () => {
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
  };

  const handlePhoneVerified = useCallback(async () => {
    await refreshSession();
    setFlowActive(false);
    navigate(continuePath, { replace: true });
  }, [continuePath, navigate, refreshSession]);

  const handleSkipPhoneOtp = useCallback(async () => {
    await refreshSession();
    message.success(t('auth.registerSuccessMobilePending'));
    setFlowActive(false);
    navigate(continuePath, { replace: true });
  }, [continuePath, navigate, refreshSession, t]);

  const resendCode = useCallback(async () => {
    setError(null);
    const err = await resendRegistrationCode();
    if (err) setError(err);
    else message.success(t('auth.codeResent'));
  }, [resendRegistrationCode, t]);

  return {
    t,
    palette,
    error,
    loading,
    isVendor,
    setIsVendor,
    draft,
    updateDraft: (partial: Partial<FormDraft>) =>
      setDraft(current => ({ ...current, ...partial })),
    submit,
    verifying,
    verifyPhone,
    verificationCode,
    setVerificationCode,
    submitVerification,
    handlePhoneVerified,
    handleSkipPhoneOtp,
    resendCode,
    changeEmail: () => {
      setError(null);
      setVerificationCode('');
      setVerifying(false);
      setFlowActive(false);
    },
    // Someone already signed in has nothing to register for.
    redirectTo:
      isSignedIn && !loading && !verifying && !verifyPhone && !flowActive
        ? continuePath
        : null,
    loginPath: withNextPath(ROUTES.LOGIN, nextPath),
  };
}
