import { Link, Navigate } from 'react-router-dom';
import { AuthShell } from '@/components/auth/auth-shell';
import { MobileOtpPanel } from '@/components/auth/mobile-otp-panel';
import { SocialButtons } from '@/components/auth/social-buttons';
import { PasswordStrength } from '@/components/auth/password-strength';
import { PasswordInput } from '@/components/auth/password-input';
import { Button } from '@/components/ui/button';
import { useRegisterPage } from './helper';
import {
  AuthTitle,
  AuthSubtitle,
  AuthForm,
  Field,
  FieldHint,
  Label,
  Input,
  AuthFooter,
  ErrorMsg,
  LinkRow,
  RoleField,
  RoleGroup,
  RoleLabel,
  TextButton,
  VendorNote,
  CaptchaSlot,
} from './styled';

export default function RegisterPage() {
  const page = useRegisterPage();
  const { t, palette, draft, error } = page;

  if (page.redirectTo) return <Navigate to={page.redirectTo} replace />;

  if (page.verifyPhone) {
    return (
      <AuthShell mode="register">
        <AuthTitle $palette={palette}>{t('auth.verifyPhoneTitle')}</AuthTitle>
        <AuthSubtitle $palette={palette}>
          {t('auth.completeProfilePhoneHint')}
        </AuthSubtitle>
        {error && (
          <ErrorMsg role="alert" $palette={palette}>
            {error}
          </ErrorMsg>
        )}
        <MobileOtpPanel
          phone={draft.phone}
          onPhoneChange={phone => page.updateDraft({ phone })}
          allowPhoneEdit
          allowSaveWithoutSms
          autoSendOnMount
          onVerified={page.handlePhoneVerified}
          onSavedUnverified={page.handleSkipPhoneOtp}
          secondaryAction={{
            label: t('auth.saveMobileUnverified'),
            onClick: () => void page.handleSkipPhoneOtp(),
          }}
        />
      </AuthShell>
    );
  }

  if (page.verifying) {
    return (
      <AuthShell mode="register">
        <AuthTitle $palette={palette}>{t('auth.verifyTitle')}</AuthTitle>
        <AuthSubtitle $palette={palette}>
          {t('auth.verifySubtitle', { email: draft.email })}
        </AuthSubtitle>
        {error && (
          <ErrorMsg role="alert" $palette={palette}>
            {error}
          </ErrorMsg>
        )}
        <AuthForm
          onSubmit={event => {
            event.preventDefault();
            void page.submitVerification();
          }}
        >
          <Field $palette={palette}>
            <Label $palette={palette} htmlFor="register-code">
              {t('auth.verificationCode')}
            </Label>
            <Input
              id="register-code"
              $palette={palette}
              inputMode="numeric"
              autoComplete="one-time-code"
              maxLength={6}
              value={page.verificationCode}
              onChange={event => page.setVerificationCode(event.target.value)}
              required
              autoFocus
            />
          </Field>
          <Button
            type="submit"
            variant="primary"
            size="lg"
            fullWidth
            loading={page.loading}
          >
            {t('auth.verifyAndContinue')}
          </Button>
          <LinkRow>
            <TextButton
              type="button"
              $palette={palette}
              onClick={page.changeEmail}
            >
              {t('auth.changeEmail')}
            </TextButton>
            <TextButton
              type="button"
              $palette={palette}
              onClick={() => void page.resendCode()}
            >
              {t('auth.resendCode')}
            </TextButton>
          </LinkRow>
        </AuthForm>
      </AuthShell>
    );
  }

  return (
    <AuthShell mode="register">
      <AuthTitle $palette={palette}>{t('auth.registerTitle')}</AuthTitle>
      <AuthSubtitle $palette={palette}>
        {t('auth.registerSubtitle')}
      </AuthSubtitle>

      <RoleField>
        <Label as="span" $palette={palette}>
          {t('auth.role')}
        </Label>
        <RoleGroup $palette={palette}>
          <RoleLabel $palette={palette} $active={!page.isVendor}>
            <input
              type="radio"
              name="account-purpose"
              checked={!page.isVendor}
              onChange={() => page.setIsVendor(false)}
            />
            {t('auth.customer')}
          </RoleLabel>
          <RoleLabel $palette={palette} $active={page.isVendor}>
            <input
              type="radio"
              name="account-purpose"
              checked={page.isVendor}
              onChange={() => page.setIsVendor(true)}
            />
            {t('auth.vendor')}
          </RoleLabel>
        </RoleGroup>
      </RoleField>
      {page.isVendor && (
        <VendorNote $palette={palette}>{t('auth.vendorNextStep')}</VendorNote>
      )}

      <SocialButtons />

      <AuthForm
        noValidate
        onSubmit={event => {
          event.preventDefault();
          void page.submit();
        }}
      >
        <Field $palette={palette}>
          <Label $palette={palette} htmlFor="register-name">
            {t('auth.name')}
          </Label>
          <Input
            id="register-name"
            $palette={palette}
            type="text"
            autoComplete="name"
            placeholder={t('customer.addressFullNamePlaceholder')}
            value={draft.name}
            onChange={e => page.updateDraft({ name: e.target.value })}
            required
          />
        </Field>
        <Field $palette={palette}>
          <Label $palette={palette} htmlFor="register-email">
            {t('auth.emailAddress')}
          </Label>
          <Input
            id="register-email"
            $palette={palette}
            type="email"
            autoComplete="email"
            placeholder={t('auth.emailPlaceholder')}
            value={draft.email}
            onChange={e => page.updateDraft({ email: e.target.value })}
            required
          />
        </Field>
        <Field $palette={palette}>
          <Label $palette={palette} htmlFor="register-phone">
            {t('auth.mobileNumber')}
          </Label>
          <Input
            id="register-phone"
            $palette={palette}
            type="tel"
            inputMode="tel"
            autoComplete="tel"
            placeholder={t('auth.mobilePlaceholder')}
            value={draft.phone}
            onChange={e => page.updateDraft({ phone: e.target.value })}
            required
          />
        </Field>
        <Field $palette={palette}>
          <Label $palette={palette} htmlFor="register-password">
            {t('auth.createPassword')}
          </Label>
          <PasswordInput
            id="register-password"
            autoComplete="new-password"
            value={draft.password}
            onChange={password => page.updateDraft({ password })}
            required
          />
          <FieldHint $palette={palette}>{t('auth.passwordHint')}</FieldHint>
          <PasswordStrength password={draft.password} />
        </Field>
        <CaptchaSlot id="clerk-captcha" />
        {error && (
          <ErrorMsg role="alert" $palette={palette}>
            {error}
          </ErrorMsg>
        )}
        <Button
          type="submit"
          variant="primary"
          size="lg"
          fullWidth
          loading={page.loading}
        >
          {page.isVendor ? t('auth.registerAndApply') : t('auth.register')}
        </Button>
      </AuthForm>

      <AuthFooter $palette={palette}>
        {t('auth.hasAccount')}{' '}
        <Link to={page.loginPath}>{t('auth.login')}</Link>
      </AuthFooter>
    </AuthShell>
  );
}
