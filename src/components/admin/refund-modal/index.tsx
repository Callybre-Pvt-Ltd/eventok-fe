import { Input, InputNumber } from 'antd';
import { RotateCcw } from 'lucide-react';
import { useTranslation } from 'react-i18next';
import { Field, FieldLabel, FormModal } from '@/components/ui/form-modal';
import type { AdminPayment } from '@/services/adminService';
import { formatRupees, shortId } from '@/utils/admin/format';
import { useRefundModal } from './helper';
import { AmountField } from './styled';

interface RefundModalProps {
  payment: AdminPayment;
  /** What is left on the payment after earlier refunds. */
  refundable: number;
  onClose: () => void;
}

export function RefundModal({
  payment,
  refundable,
  onClose,
}: RefundModalProps) {
  const { t } = useTranslation();
  const { amount, setAmount, reason, setReason, canSubmit, isPending, submit } =
    useRefundModal(payment.id, refundable, onClose);

  return (
    <FormModal
      open
      onClose={onClose}
      icon={RotateCcw}
      title={t('admin.refundTitle', { id: shortId(payment.id) })}
      subtitle={t('admin.refundSubtitle', { amount: formatRupees(refundable) })}
      width={480}
      primaryLabel={t('admin.refundSubmit')}
      primaryDanger
      primaryLoading={isPending}
      primaryDisabled={!canSubmit}
      onPrimary={submit}
      secondaryLabel={t('admin.cancel')}
    >
      <AmountField>
        <Field>
          <FieldLabel>{t('admin.amount')}</FieldLabel>
          <InputNumber<number>
            value={amount}
            onChange={setAmount}
            min={1}
            max={refundable}
            precision={2}
            prefix="₹"
            size="large"
          />
        </Field>
      </AmountField>
      <Field>
        <FieldLabel>{t('admin.reason')}</FieldLabel>
        <Input.TextArea
          rows={3}
          maxLength={500}
          value={reason}
          onChange={event => setReason(event.target.value)}
          placeholder={t('admin.refundReasonPlaceholder')}
        />
      </Field>
    </FormModal>
  );
}
