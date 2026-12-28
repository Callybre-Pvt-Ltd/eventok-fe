import { useTranslation } from 'react-i18next';
import { Button } from '@/components/ui/button';
import type { User } from '@/types';
import { useMobileOtpPanel } from './helper';
import {
  ActionRow,
  AlertBox,
  FieldGroup,
  FieldHint,
  FieldLabel,
  NoticeBox,
  PanelWrap,
  PhoneInput,
  TextLinkBtn,
} from './styled';

interface MobileOtpPanelProps {
  phone: string;
  onPhoneChange: (next: string) => void;
  allowPhoneEdit?: boolean;
  autoSendOnMount?: boolean;
  allowSaveWithoutSms?: boolean;
  beforeSend?: () => Promise<string | null>;
  sendButtonLabel?: string;
  saveUnverifiedButtonLabel?: string;
  verifyButtonLabel?: string;
  phoneLabel?: string;
  secondaryAction?: {
    label: string;
    onClick: () => void;
  };
  onVerified: (user?: User) => Promise<void> | void;
  onSavedUnverified?: (user?: User) => Promise<void> | void;
}

export function MobileOtpPanel({
  phone,
  onPhoneChange,
  allowPhoneEdit = true,
  autoSendOnMount = false,
  allowSaveWithoutSms = false,
  beforeSend,
  sendButtonLabel,
  saveUnverifiedButtonLabel,
  verifyButtonLabel,
  phoneLabel,
  secondaryAction,
  onVerified,
  onSavedUnverified,
}: MobileOtpPanelProps) {
  const { t } = useTranslation();
  const {
    palette,
    step,
    otpCode,
    updateOtpCode,
    maskedPhone,
    cooldownSeconds,
    sending,
    verifying,
    checkingStatus,
    statusResolved,
    error,
    setError,
    smsUnconfigured,
    missingConfigKeys,
    checkSmsAvailability,
    sendOtp,
    saveMobileOnly,
    verifyOtp,
    changePhoneNumber,
  } = useMobileOtpPanel({
    phone,
    onPhoneChange,
    autoSendOnMount,
    allowSaveWithoutSms,
    beforeSend,
    onVerified,
    onSavedUnverified,
  });

  return (
    <PanelWrap>
      {error && <AlertBox $palette={palette}>{error}</AlertBox>}

      {checkingStatus && !statusResolved && (
        <NoticeBox $palette={palette}>{t('auth.smsCheckingStatus')}</NoticeBox>
      )}

      {smsUnconfigured && (
        <NoticeBox $palette={palette}>
          <div>
            {allowSaveWithoutSms
              ? t('auth.smsPendingSaveNotice')
              : t('auth.smsNotConfiguredNotice')}
          </div>
          {!allowSaveWithoutSms && missingConfigKeys.length > 0 && (
            <div>
              {t('auth.smsMissingVarsHint', {
                vars: missingConfigKeys.join(', '),
              })}
            </div>
          )}
        </NoticeBox>
      )}

      {step === 'phone' ? (
        <>
          <FieldGroup>
            <FieldLabel $palette={palette}>
              {phoneLabel ?? t('auth.completeProfilePhoneLabel')}
            </FieldLabel>
            <PhoneInput
              $palette={palette}
              type="tel"
              inputMode="tel"
              autoComplete="tel"
              value={phone}
              disabled={!allowPhoneEdit || sending}
              placeholder={t('auth.mobilePlaceholder')}
              onChange={e => {
                setError(null);
                onPhoneChange(e.target.value);
              }}
            />
            <FieldHint $palette={palette}>
              {t('auth.completeProfilePhoneHint')}
            </FieldHint>
          </FieldGroup>

          {smsUnconfigured && allowSaveWithoutSms ? (
            <Button
              type="button"
              variant="primary"
              size="lg"
              fullWidth
              loading={sending}
              disabled={checkingStatus && !statusResolved}
              onClick={() => void saveMobileOnly()}
            >
              {saveUnverifiedButtonLabel ?? t('auth.saveMobileUnverified')}
            </Button>
          ) : (
            <Button
              type="button"
              variant="primary"
              size="lg"
              fullWidth
              loading={sending}
              disabled={smsUnconfigured || (checkingStatus && !statusResolved)}
              onClick={() => void sendOtp()}
            >
              {sending
                ? t('auth.verifyPhoneSendingOtp')
                : sendButtonLabel ?? t('auth.verifyPhoneSendOtp')}
            </Button>
          )}

          {(secondaryAction || smsUnconfigured) && (
            <ActionRow>
              {secondaryAction ? (
                <TextLinkBtn
                  type="button"
                  $palette={palette}
                  onClick={secondaryAction.onClick}
                >
                  {secondaryAction.label}
                </TextLinkBtn>
              ) : (
                <span />
              )}
              {smsUnconfigured && (
                <TextLinkBtn
                  type="button"
                  $palette={palette}
                  disabled={checkingStatus}
                  onClick={() => void checkSmsAvailability(true)}
                >
                  {checkingStatus
                    ? t('auth.smsCheckingStatus')
                    : t('auth.smsRecheckStatus')}
                </TextLinkBtn>
              )}
            </ActionRow>
          )}
        </>
      ) : (
        <>
          <NoticeBox $palette={palette}>
            {t('auth.verifyPhoneSubtitle', {
              phone: maskedPhone ?? phone,
            })}
          </NoticeBox>

          <FieldGroup>
            <FieldLabel $palette={palette}>
              {t('auth.verifyPhoneCodeLabel')}
            </FieldLabel>
            <PhoneInput
              $palette={palette}
              inputMode="numeric"
              autoComplete="one-time-code"
              maxLength={6}
              placeholder={t('auth.verifyPhoneCodePlaceholder')}
              value={otpCode}
              disabled={verifying}
              onChange={e => updateOtpCode(e.target.value)}
            />
          </FieldGroup>

          <Button
            type="button"
            variant="primary"
            size="lg"
            fullWidth
            loading={verifying}
            onClick={() => void verifyOtp()}
          >
            {verifyButtonLabel ?? t('auth.verifyPhoneConfirmBtn')}
          </Button>

          <ActionRow>
            {allowPhoneEdit ? (
              <TextLinkBtn
                type="button"
                $palette={palette}
                disabled={sending || verifying}
                onClick={changePhoneNumber}
              >
                {t('auth.verifyPhoneChangeNumber')}
              </TextLinkBtn>
            ) : secondaryAction ? (
              <TextLinkBtn
                type="button"
                $palette={palette}
                disabled={sending || verifying}
                onClick={secondaryAction.onClick}
              >
                {secondaryAction.label}
              </TextLinkBtn>
            ) : (
              <span />
            )}

            <TextLinkBtn
              type="button"
              $palette={palette}
              disabled={cooldownSeconds > 0 || sending || verifying}
              onClick={() => void sendOtp()}
            >
              {cooldownSeconds > 0
                ? t('auth.verifyPhoneResendIn', { seconds: cooldownSeconds })
                : t('auth.verifyPhoneResendOtp')}
            </TextLinkBtn>
          </ActionRow>
        </>
      )}
    </PanelWrap>
  );
}
