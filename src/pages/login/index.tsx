import { useTranslation } from 'react-i18next';
import { Link } from 'react-router-dom';
import { AuthShell } from '@/components/auth/auth-shell';
import { SocialButtons } from '@/components/auth/social-buttons';
import { PasswordInput } from '@/components/auth/password-input';
import { Button } from '@/components/ui/button';
import { ROUTES } from '@/constants/routes';
import { withNextPath } from '@/utils/auth/auth-return';
import { useLoginPage } from './helper';
import {
  AuthTitle,
  AuthSubtitle,
  AuthForm,
  ErrorActions,
  Field,
  Label,
  LabelRow,
  LinkRow,
  Input,
  AuthFooter,
  ErrorMsg,
  SocialGap,
  TextButton,
} from './styled';

export default function LoginPage() {
  const { t } = useTranslation();
  const {
    palette,
    error,
    loading,
    clerkLoaded,
    hasStaleSessionError,
    sessionError,
    onRetrySession,
    onSignOut,
    nextPath,
    onSubmit,
    needsCode,
    code,
    setCode,
    onVerifyCode,
    onResendCode,
    cancelCode,
  } = useLoginPage();

  if (needsCode) {
    return (
      <AuthShell>
        <AuthTitle $palette={palette}>{t('auth.deviceVerifyTitle')}</AuthTitle>
        <AuthSubtitle $palette={palette}>
          {t('auth.deviceVerifySubtitle')}
        </AuthSubtitle>
        {error && (
          <ErrorMsg role="alert" $palette={palette}>
            {error}
          </ErrorMsg>
        )}
        <AuthForm
          onSubmit={e => {
            e.preventDefault();
            void onVerifyCode();
          }}
        >
          <Field $palette={palette}>
            <Label $palette={palette} htmlFor="login-code">
              {t('auth.verificationCode')}
            </Label>
            <Input
              id="login-code"
              autoFocus
              $palette={palette}
              inputMode="numeric"
              autoComplete="one-time-code"
              maxLength={6}
              value={code}
              onChange={e => setCode(e.target.value)}
              required
            />
          </Field>
          <Button
            type="submit"
            variant="primary"
            size="lg"
            fullWidth
            loading={loading}
          >
            {t('auth.verifyAndContinue')}
          </Button>
          <LinkRow>
            <TextButton type="button" $palette={palette} onClick={cancelCode}>
              {t('auth.backToLogin')}
            </TextButton>
            <TextButton
              type="button"
              $palette={palette}
              onClick={() => void onResendCode()}
            >
              {t('auth.resendCode')}
            </TextButton>
          </LinkRow>
        </AuthForm>
      </AuthShell>
    );
  }

  return (
    <AuthShell>
      <AuthTitle $palette={palette}>{t('auth.loginTitle')}</AuthTitle>
      <AuthSubtitle $palette={palette}>{t('auth.loginSubtitle')}</AuthSubtitle>
      {hasStaleSessionError && (
        <ErrorMsg role="alert" $palette={palette}>
          <span>{sessionError ?? t('auth.portalUnavailable')}</span>
          <ErrorActions>
            <button type="button" onClick={onRetrySession}>
              {t('common.retry')}
            </button>
            <button type="button" onClick={onSignOut}>
              {t('auth.signOut')}
            </button>
          </ErrorActions>
        </ErrorMsg>
      )}
      {error &&
        (!hasStaleSessionError ||
          error !== (sessionError ?? t('auth.portalUnavailable'))) && (
          <ErrorMsg role="alert" $palette={palette}>
            {error}
          </ErrorMsg>
        )}
      <AuthForm
        noValidate
        onSubmit={e => {
          e.preventDefault();
          const fd = new FormData(e.currentTarget);
          void onSubmit(
            (fd.get('email') as string) ?? '',
            (fd.get('password') as string) ?? '',
          );
        }}
      >
        <Field $palette={palette}>
          <Label $palette={palette} htmlFor="login-email">
            {t('auth.email')}
          </Label>
          <Input
            id="login-email"
            $palette={palette}
            name="email"
            type="email"
            autoComplete="email"
            placeholder={t('auth.emailPlaceholder')}
            required
          />
        </Field>
        <Field $palette={palette}>
          <LabelRow>
            <Label $palette={palette} htmlFor="login-password">
              {t('auth.password')}
            </Label>
            <Link to={ROUTES.FORGOT_PASSWORD}>{t('auth.forgotPassword')}</Link>
          </LabelRow>
          <PasswordInput id="login-password" name="password" required />
        </Field>
        <Button
          type="submit"
          variant="primary"
          size="lg"
          fullWidth
          loading={loading}
          disabled={!clerkLoaded}
        >
          {t('auth.login')}
        </Button>
      </AuthForm>
      <SocialGap>
        <SocialButtons dividerPosition="above" />
      </SocialGap>
      <AuthFooter $palette={palette}>
        {t('auth.noAccount')}{' '}
        <Link to={withNextPath(ROUTES.REGISTER, nextPath)}>
          {t('auth.register')}
        </Link>
      </AuthFooter>
    </AuthShell>
  );
}
