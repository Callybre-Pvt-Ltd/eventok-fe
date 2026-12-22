import type { Booking } from '@/types';
import { bookingLabelKey } from '@/utils/booking-status';
import { ENV } from '@/config/env';
import {
  canPay,
  isVendorCancelled,
  paymentTag,
} from '@/utils/customer-bookings';

/** What a single booking row shows, resolved from the booking itself. */
export function describeBooking(booking: Booking) {
  const labelKey = isVendorCancelled(booking)
    ? 'customer.bookingStatusVendorCancelled'
    : bookingLabelKey(booking.status);
  const paymentDueOnRequest =
    canPay(booking) && booking.status !== 'payment_pending';
  return {
    labelKey,
    noteKey: `${labelKey}Note`,
    paymentTag: paymentTag(booking.paymentStatus),
    advance: ENV.paymentsEnabled ? Number(booking.advanceAmount) || 0 : 0,
    paymentHintKey: paymentDueOnRequest ? 'customer.advanceHint' : null,
    addressLine:
      booking.addressSnapshot?.formattedAddress ||
      booking.eventLocation ||
      booking.city,
    contactLine: [
      booking.addressSnapshot?.fullName,
      booking.addressSnapshot?.mobileNumber,
    ]
      .filter(Boolean)
      .join(' · '),
  };
}
