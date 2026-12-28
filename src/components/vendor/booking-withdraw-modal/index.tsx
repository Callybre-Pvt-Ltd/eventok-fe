import { Input, Select } from 'antd';
import { AlertTriangle } from 'lucide-react';
import { useTranslation } from 'react-i18next';
import {
  Field,
  FieldLabel,
  FormModal,
  PreviewCard,
  PreviewRow,
} from '@/components/ui/form-modal';
import { usePortalPalette } from '@/components/ui/portal-primitives/helper';
import {
  useWithdrawModal,
  WITHDRAW_NOTE_LIMIT,
  type WithdrawTarget,
} from './helper';
import { ModalSelectWrap } from './styled';

interface VendorBookingWithdrawModalProps {
  target: WithdrawTarget | null;
  loading: boolean;
  onClose: () => void;
  onConfirm: (reason: string) => void;
}

export function VendorBookingWithdrawModal({
  target,
  loading,
  onClose,
  onConfirm,
}: VendorBookingWithdrawModalProps) {
  const { t } = useTranslation();
  const { palette } = usePortalPalette();
  const form = useWithdrawModal(target);

  return (
    <FormModal
      open={Boolean(target)}
      onClose={onClose}
      icon={AlertTriangle}
      title={t(form.copy.title)}
      subtitle={t(form.copy.subtitle)}
      primaryLabel={t(form.copy.confirm)}
      onPrimary={() => onConfirm(form.reason)}
      primaryDanger
      primaryLoading={loading}
      primaryDisabled={!form.canSubmit}
      secondaryLabel={t('vendor.keepBooking')}
    >
      {form.refundCopy && (
        <PreviewCard $palette={palette}>
          <PreviewRow>{form.refundCopy}</PreviewRow>
        </PreviewCard>
      )}

      <Field>
        <FieldLabel>{t('vendor.rejectReasonLabel')}</FieldLabel>
        <ModalSelectWrap>
          <Select
            value={form.reasonKey}
            onChange={form.setReasonKey}
            options={form.reasonOptions}
          />
        </ModalSelectWrap>
      </Field>

      <Field>
        <FieldLabel>{t('vendor.rejectNoteLabel')}</FieldLabel>
        <Input.TextArea
          value={form.note}
          onChange={event => form.setNote(event.target.value)}
          placeholder={t('vendor.rejectReasonPlaceholder')}
          maxLength={WITHDRAW_NOTE_LIMIT}
          rows={3}
        />
      </Field>
    </FormModal>
  );
}
