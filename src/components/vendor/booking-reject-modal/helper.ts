import { useState } from 'react';
import { useTranslation } from 'react-i18next';
import type { Booking } from '@/types';
import { formatPrice } from '@/utils/storefront/pricing';
import { paidAmount, REJECT_REASON_KEYS } from '@/utils/vendor-bookings';

export const REJECT_NOTE_LIMIT = 800;

export function useRejectModal(booking: Booking | null) {
  const { t } = useTranslation();
  const [reasonKey, setReasonKey] = useState(REJECT_REASON_KEYS[0]);
  const [note, setNote] = useState('');

  const paid = booking ? paidAmount(booking) : 0;
  const detail = note.trim();
  const isOther = reasonKey === REJECT_REASON_KEYS.at(-1);

  return {
    reasonKey,
    setReasonKey,
    note,
    setNote,
    reasonOptions: REJECT_REASON_KEYS.map(key => ({
      value: key,
      label: t(key),
    })),
    refundCopy:
      paid > 0
        ? t('vendor.rejectRefundWarning', { amount: formatPrice(paid) })
        : t('vendor.rejectNoAdvanceWarning'),
    // "Other" alone tells the customer nothing, so it needs a note.
    canSubmit: !isOther || detail.length > 0,
    reason: isOther
      ? detail
      : [t(reasonKey), detail].filter(Boolean).join(': '),
  };
}
