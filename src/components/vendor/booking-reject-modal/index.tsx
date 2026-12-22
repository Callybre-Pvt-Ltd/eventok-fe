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
import type { Booking } from '@/types';
import { REJECT_NOTE_LIMIT, useRejectModal } from './helper';
import { ModalSelectWrap } from './styled';

interface VendorBookingRejectModalProps {
  booking: Booking | null;
  loading: boolean;
  onClose: () => void;
  onConfirm: (reason: string) => void;
}

export function VendorBookingRejectModal({
  booking,
  loading,
  onClose,
  onConfirm,
}: VendorBookingRejectModalProps) {
  const { t } = useTranslation();
  const { palette } = usePortalPalette();
  const form = useRejectModal(booking);

  return (
    <FormModal
      open={Boolean(booking)}
      onClose={onClose}
      icon={AlertTriangle}
      title={t('vendor.rejectConfirmTitle')}
      subtitle={t('vendor.rejectReasonPrompt')}
      primaryLabel={t('vendor.confirmReject')}
      onPrimary={() => onConfirm(form.reason)}
      primaryDanger
      primaryLoading={loading}
      primaryDisabled={!form.canSubmit}
      secondaryLabel={t('vendor.cancel')}
    >
      <PreviewCard $palette={palette}>
        <PreviewRow>{form.refundCopy}</PreviewRow>
      </PreviewCard>

      <Field>
        <FieldLabel>{t('vendor.rejectReasonLabel')}</FieldLabel>
        <ModalSelectWrap>
          <Select
            size="large"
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
          maxLength={REJECT_NOTE_LIMIT}
          rows={3}
        />
      </Field>
    </FormModal>
  );
}
