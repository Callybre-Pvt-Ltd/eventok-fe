import { ENV } from '@/config/env';
import type { Booking } from '@/types';
import type { BookingTone } from '@/utils/booking-status';

const SETTLED_PAYMENTS = new Set(['SUCCESS', 'REFUNDED']);

const OPEN_STATUSES: Booking['status'][] = [
  'pending_vendor_acceptance',
  'payment_pending',
  'confirmed',
];

const normalize = (paymentStatus?: string | null) =>
  (paymentStatus ?? '').toUpperCase();

/** Quote enquiries share the list with bookings but cannot be paid, moved or cancelled here. */
export const isPlacedBooking = (booking: Booking): boolean =>
  Boolean(booking.pricingMode);

export const isAdvancePaid = (paymentStatus?: string | null): boolean =>
  normalize(paymentStatus) === 'SUCCESS';

export function canPay(booking: Booking): boolean {
  if (!ENV.paymentsEnabled || !isPlacedBooking(booking)) return false;
  if (SETTLED_PAYMENTS.has(normalize(booking.paymentStatus))) return false;
  if (booking.status === 'payment_pending') return true;
  return (
    Number(booking.advanceAmount) > 0 &&
    (booking.status === 'pending_vendor_acceptance' ||
      booking.status === 'confirmed')
  );
}

/** Open bookings can be cancelled or moved to another date by the customer. */
export const canChange = (booking: Booking): boolean =>
  isPlacedBooking(booking) && OPEN_STATUSES.includes(booking.status);

export const canReview = (booking: Booking): boolean =>
  isPlacedBooking(booking) && booking.status === 'completed';

/** A vendor who cancels always leaves a reason; a customer who cancels does not. */
export const isVendorCancelled = (booking: Booking): boolean =>
  booking.status === 'cancelled' && Boolean(booking.rejectionReason);

export const needsAnotherVendor = (booking: Booking): boolean =>
  booking.status === 'rejected' || isVendorCancelled(booking);

/** Direct bookings ask for the advance; quotation bookings are paid in full. */
export const amountDue = (booking: Booking): number =>
  Number(booking.advanceAmount) || Number(booking.totalAmount) || 0;

export function consolidatedTone(overallStatus: string): BookingTone {
  switch (overallStatus) {
    case 'CONFIRMED':
    case 'COMPLETED':
      return 'positive';
    case 'PARTIALLY_CONFIRMED':
      return 'active';
    case 'CANCELLED':
    case 'ATTENTION_REQUIRED':
      return 'negative';
    default:
      return 'pending';
  }
}

const CONSOLIDATED_LABEL_KEYS: Record<string, string> = {
  CONFIRMED: 'customer.groupAllConfirmed',
  PARTIALLY_CONFIRMED: 'customer.bookingStatusPartiallyConfirmed',
  PAYMENT_PENDING: 'customer.paymentStatusPending',
  COMPLETED: 'customer.bookingStatusCompleted',
  ATTENTION_REQUIRED: 'customer.bookingStatusAttentionRequired',
  CANCELLED: 'customer.bookingStatusCancelled',
};

export const consolidatedLabelKey = (overallStatus: string): string =>
  CONSOLIDATED_LABEL_KEYS[overallStatus] ??
  'customer.bookingStatusPendingConfirmation';

export function rawStatusTone(rawStatus: string): BookingTone {
  switch (rawStatus) {
    case 'CONFIRMED':
    case 'COMPLETED':
      return 'positive';
    case 'IN_PROGRESS':
      return 'active';
    case 'REJECTED':
    case 'CANCELLED':
      return 'negative';
    default:
      return 'pending';
  }
}

export function paymentTag(
  paymentStatus?: string | null,
): { labelKey: string; color: string } | null {
  if (!ENV.paymentsEnabled && !SETTLED_PAYMENTS.has(normalize(paymentStatus))) {
    return null;
  }
  switch (normalize(paymentStatus)) {
    case 'SUCCESS':
      return { labelKey: 'customer.paymentStatusPaid', color: 'green' };
    case 'PENDING':
    case 'PROCESSING':
      return { labelKey: 'customer.paymentStatusPending', color: 'orange' };
    case 'REFUNDED':
      return { labelKey: 'customer.paymentStatusRefunded', color: 'purple' };
    case 'FAILED':
    case 'CANCELLED':
      return { labelKey: 'customer.paymentStatusFailed', color: 'red' };
    default:
      return null;
  }
}
