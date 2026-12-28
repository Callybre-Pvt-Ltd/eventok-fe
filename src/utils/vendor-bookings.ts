import type { Booking, BookingStatus } from '@/types';

export const VENDOR_STATUS_FILTERS: (BookingStatus | 'all')[] = [
  'all',
  'pending_vendor_acceptance',
  'confirmed',
  'in_progress',
  'completed',
  'rejected',
  'cancelled',
];

export const REJECT_REASON_KEYS = [
  'vendor.rejectReasonDate',
  'vendor.rejectReasonArea',
  'vendor.rejectReasonCapacity',
  'vendor.rejectReasonRequests',
  'vendor.rejectReasonOther',
];

export const CANCEL_REASON_KEYS = [
  'vendor.cancelReasonEmergency',
  'vendor.cancelReasonStaff',
  'vendor.cancelReasonDate',
  'vendor.cancelReasonVenue',
  'vendor.rejectReasonOther',
];

export const BOOKING_STATUS_COLOR: Record<string, string> = {
  pending_vendor_acceptance: 'gold',
  payment_pending: 'orange',
  confirmed: 'green',
  in_progress: 'geekblue',
  completed: 'purple',
  rejected: 'red',
  disputed: 'volcano',
  cancelled: 'default',
};

const STATUS_LABEL_KEYS: Record<string, string> = {
  pending_vendor_acceptance: 'vendor.statusPendingAcceptance',
  payment_pending: 'vendor.statusPendingPayment',
  confirmed: 'vendor.statusConfirmed',
  in_progress: 'vendor.statusInProgress',
  completed: 'vendor.statusCompleted',
  rejected: 'vendor.statusRejected',
  disputed: 'vendor.statusDisputed',
  cancelled: 'vendor.statusCancelled',
};

export const vendorStatusLabelKey = (status: string): string =>
  STATUS_LABEL_KEYS[status] ?? 'vendor.statusPendingAcceptance';

export function vendorPaymentBadge(paymentStatus?: string | null): {
  labelKey: string;
  color: string;
} {
  switch ((paymentStatus ?? '').toUpperCase()) {
    case 'SUCCESS':
      return { labelKey: 'vendor.paymentPaid', color: 'green' };
    case 'PENDING':
    case 'PROCESSING':
      return { labelKey: 'vendor.paymentPending', color: 'orange' };
    case 'REFUNDED':
      return { labelKey: 'vendor.paymentRefunded', color: 'purple' };
    case 'FAILED':
    case 'CANCELLED':
      return { labelKey: 'vendor.paymentFailed', color: 'red' };
    default:
      return { labelKey: 'vendor.paymentUnpaid', color: 'default' };
  }
}

/** What the customer has really paid; a requested advance is not money received. */
export const paidAmount = (booking: Booking): number =>
  (booking.paymentStatus ?? '').toUpperCase() === 'SUCCESS'
    ? Number(booking.advanceAmount) || Number(booking.totalAmount) || 0
    : 0;

/** The vendor's share of a booking, after the platform commission. */
export const vendorEarning = (booking: Booking): number =>
  Math.max(
    0,
    (Number(booking.totalAmount) || 0) -
      (Number(booking.commissionAmount) || 0),
  );

export function bookingAddress(booking: Booking): {
  primaryLine: string;
  secondaryLine: string;
  recipientLine: string;
} {
  const snap = booking.addressSnapshot;
  if (!snap) {
    return {
      primaryLine: booking.eventLocation || booking.city || '',
      secondaryLine: '',
      recipientLine: '',
    };
  }
  const place = [snap.city, snap.state].filter(Boolean).join(', ');
  return {
    primaryLine:
      snap.formattedAddress ||
      [snap.houseFlatNo, snap.streetArea, snap.landmark]
        .filter(Boolean)
        .join(', '),
    secondaryLine: snap.pincode ? `${place} - ${snap.pincode}` : place,
    recipientLine: [snap.fullName, snap.mobileNumber]
      .filter(Boolean)
      .join(' · '),
  };
}
