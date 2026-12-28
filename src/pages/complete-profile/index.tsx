import { CheckCircle2 } from 'lucide-react';
import { useTranslation } from 'react-i18next';
import { AuthShell } from '@/components/auth/auth-shell';
import { MobileOtpPanel } from '@/components/auth/mobile-otp-panel';
import { useCompleteProfilePage } from './helper';
import {
  AuthSubtitle,
  AuthTitle,
  EmailBadgeCard,
  EmailMetaLabel,
  EmailValueText,
  ErrorMsg,
  Field,
  FooterSignOutRow,
  Input,
  Label,
  StepBody,
  TextButton,
  VerifiedChip,
} from './styled';

export default function CompleteProfilePage() {
  const { t } = useTranslation();
  const {
    palette,
    user,
    fullName,
    setFullName,
    phone,
    setPhone,
    nameError,
    syncNameBeforeSend,
    handleVerified,
    handleSavedUnverified,
    handleSignOut,
  } = useCompleteProfilePage();

  return (
    <AuthShell
      eyebrow={t('auth.completeProfileAsideEyebrow')}
      asideTitle={t('auth.completeProfileAsideTitle')}
      asideSubtitle={t('auth.completeProfileAsideSubtitle')}
    >
      <AuthTitle $palette={palette}>{t('auth.completeProfileTitle')}</AuthTitle>
      <AuthSubtitle $palette={palette}>
        {t('auth.completeProfileSubtitle')}
      </AuthSubtitle>

      {user?.email && (
        <EmailBadgeCard $palette={palette}>
          <div>
            <EmailMetaLabel $palette={palette}>
              {t('auth.completeProfileEmailVerified')}
            </EmailMetaLabel>
            <EmailValueText $palette={palette}>{user.email}</EmailValueText>
          </div>
          <VerifiedChip $palette={palette}>
            <CheckCircle2 size={15} aria-hidden />
            <span>{t('customer.phoneVerifiedBadge')}</span>
          </VerifiedChip>
        </EmailBadgeCard>
      )}

      {nameError && <ErrorMsg $palette={palette}>{nameError}</ErrorMsg>}

      <StepBody>
        <Field $palette={palette}>
          <Label $palette={palette}>{t('auth.completeProfileNameLabel')}</Label>
          <Input
            $palette={palette}
            value={fullName}
            autoComplete="name"
            placeholder={t('customer.addressFullNamePlaceholder')}
            onChange={e => setFullName(e.target.value)}
            required
          />
        </Field>

        <MobileOtpPanel
          phone={phone}
          onPhoneChange={setPhone}
          allowPhoneEdit
          allowSaveWithoutSms
          beforeSend={syncNameBeforeSend}
          sendButtonLabel={t('auth.completeProfileSaveAndSend')}
          verifyButtonLabel={t('auth.verifyPhoneConfirmBtn')}
          onVerified={handleVerified}
          onSavedUnverified={handleSavedUnverified}
        />
      </StepBody>

      <FooterSignOutRow>
        <TextButton
          type="button"
          $palette={palette}
          onClick={() => void handleSignOut()}
        >
          {t('auth.signOut')}
        </TextButton>
      </FooterSignOutRow>
    </AuthShell>
  );
}
