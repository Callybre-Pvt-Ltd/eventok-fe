import { useState } from 'react';
import { useTranslation } from 'react-i18next';
import { ENV } from '@/config/env';
import type { Booking } from '@/types';
import { formatPrice } from '@/utils/storefront/pricing';
import {
  CANCEL_REASON_KEYS,
  paidAmount,
  REJECT_REASON_KEYS,
} from '@/utils/vendor-bookings';

export const WITHDRAW_NOTE_LIMIT = 800;

/** `reject` turns down a new request; `cancel` ends a booking already confirmed. */
export type WithdrawKind = 'reject' | 'cancel';

export interface WithdrawTarget {
  kind: WithdrawKind;
  booking: Booking;
}

const COPY = {
  reject: {
    title: 'vendor.rejectConfirmTitle',
    subtitle: 'vendor.rejectReasonPrompt',
    confirm: 'vendor.confirmReject',
    refund: 'vendor.rejectRefundWarning',
  },
  cancel: {
    title: 'vendor.cancelConfirmTitle',
    subtitle: 'vendor.cancelConfirmCopy',
    confirm: 'vendor.confirmCancelBooking',
    refund: 'vendor.cancelRefundWarning',
  },
} as const;

export function useWithdrawModal(target: WithdrawTarget | null) {
  const { t } = useTranslation();
  const kind = target?.kind ?? 'reject';
  const reasonKeys =
    kind === 'cancel' ? CANCEL_REASON_KEYS : REJECT_REASON_KEYS;
  const [reasonKey, setReasonKey] = useState(reasonKeys[0]);
  const [note, setNote] = useState('');

  const paid = target ? paidAmount(target.booking) : 0;
  const detail = note.trim();
  const isOther = reasonKey === reasonKeys.at(-1);
  const unpaidCopy = ENV.paymentsEnabled
    ? t('vendor.rejectNoAdvanceWarning')
    : null;

  return {
    copy: COPY[kind],
    reasonKey,
    setReasonKey,
    note,
    setNote,
    reasonOptions: reasonKeys.map(key => ({ value: key, label: t(key) })),
    refundCopy:
      paid > 0
        ? t(COPY[kind].refund, { amount: formatPrice(paid) })
        : unpaidCopy,
    // "Other" alone tells the customer nothing, so it needs a note.
    canSubmit: !isOther || detail.length > 0,
    reason: isOther
      ? detail
      : [t(reasonKey), detail].filter(Boolean).join(': '),
  };
}
