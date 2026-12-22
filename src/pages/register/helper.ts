import { useCallback, useEffect, useState } from 'react';
import { message } from 'antd';
import { useTranslation } from 'react-i18next';
import { useNavigate, useSearchParams } from 'react-router-dom';
import { PASSWORD_MIN_LENGTH } from '@/constants/auth';
import { ROUTES } from '@/constants/routes';
import { useAuth } from '@/hooks/auth/use-auth';
import { useTheme } from '@/theme';
import {
  NEXT_PARAM,
  readNextPath,
  withNextPath,
} from '@/utils/auth/auth-return';
import { setAuthIntent } from '@/utils/auth/post-auth';

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const PHONE_REGEX = /^\+?[0-9]{10,15}$/;

interface FormDraft {
  email: string;
  password: string;
  confirmPassword: string;
  phone: string;
}

const normalizePhone = (raw: string): string => {
  const digits = raw.replace(/[\s()-]/g, '');
  if (/^[0-9]{10}$/.test(digits)) return `+91${digits}`;
  return digits;
};

const validateDraft = (
  draft: FormDraft,
  t: (key: string) => string,
): string | null => {
  const cleanPhone = draft.phone.replace(/[\s()-]/g, '');
  if (!draft.email.trim() || !cleanPhone || !draft.password) {
    return t('auth.fillCustomerFields');
  }
  if (!EMAIL_REGEX.test(draft.email.trim())) return t('auth.invalidEmail');
  if (!PHONE_REGEX.test(cleanPhone)) return t('auth.invalidPhone');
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
  const { register, resendRegistrationCode, verifyRegistration, isSignedIn } =
    useAuth();
  const navigate = useNavigate();
  const [searchParams, setSearchParams] = useSearchParams();
  const nextPath = readNextPath(searchParams.toString());
  // Applying as a vendor is simply a destination: everyone creates the same account, then
  // continues to the application. Keeping it in the URL makes it survive Google sign-up.
  const isVendor = nextPath === ROUTES.BECOME_VENDOR;

  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);
  const [verifying, setVerifying] = useState(false);
  const [draft, setDraft] = useState<FormDraft>({
    email: '',
    password: '',
    confirmPassword: '',
    phone: '',
  });
  const [verificationCode, setVerificationCode] = useState('');

  useEffect(() => setAuthIntent('customer'), []);

  const setIsVendor = (vendor: boolean) =>
    setSearchParams(vendor ? { [NEXT_PARAM]: ROUTES.BECOME_VENDOR } : {}, {
      replace: true,
    });

  const continuePath = withNextPath(ROUTES.AUTH_CONTINUE, nextPath);

  const submit = async () => {
    const invalid = validateDraft(draft, t);
    if (invalid) {
      setError(invalid);
      return;
    }
    setLoading(true);
    setError(null);
    const result = await register({
      name: '',
      email: draft.email,
      phone: normalizePhone(draft.phone),
      password: draft.password,
      role: 'customer',
    });
    setLoading(false);
    if (result.error) setError(result.error);
    else if (result.needsVerification) setVerifying(true);
    else navigate(continuePath, { replace: true });
  };

  const submitVerification = async () => {
    setLoading(true);
    setError(null);
    const result = await verifyRegistration(verificationCode);
    setLoading(false);
    if (result.error) setError(result.error);
    else navigate(continuePath, { replace: true });
  };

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
    verificationCode,
    setVerificationCode,
    submitVerification,
    resendCode,
    changeEmail: () => {
      setError(null);
      setVerificationCode('');
      setVerifying(false);
    },
    // Someone already signed in has nothing to register for.
    redirectTo: isSignedIn && !loading ? continuePath : null,
    loginPath: withNextPath(ROUTES.LOGIN, nextPath),
  };
}
