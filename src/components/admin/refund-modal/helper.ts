import { useState } from 'react';
import { useMutation, useQueryClient } from '@tanstack/react-query';
import { message } from 'antd';
import { useTranslation } from 'react-i18next';
import { adminService } from '@/services';

const AFFECTED_QUERIES = [
  'admin-payments',
  'admin-refunds',
  'admin-payments-summary',
];

export function useRefundModal(
  paymentId: string,
  refundable: number,
  onClose: () => void,
) {
  const { t } = useTranslation();
  const queryClient = useQueryClient();
  const [amount, setAmount] = useState<number | null>(refundable);
  const [reason, setReason] = useState('');

  const mutation = useMutation({
    mutationFn: (body: { amount: number; reason: string }) =>
      adminService.refundPayment(paymentId, body),
    onSuccess: async () => {
      message.success(t('admin.refundRequested'));
      onClose();
      await Promise.all(
        AFFECTED_QUERIES.map(key =>
          queryClient.invalidateQueries({ queryKey: [key] }),
        ),
      );
    },
    onError: (error: Error) => message.error(error.message),
  });

  const trimmedReason = reason.trim();

  return {
    amount,
    setAmount,
    reason,
    setReason,
    canSubmit: Boolean(amount && amount <= refundable && trimmedReason),
    isPending: mutation.isPending,
    submit: () => amount && mutation.mutate({ amount, reason: trimmedReason }),
  };
}
