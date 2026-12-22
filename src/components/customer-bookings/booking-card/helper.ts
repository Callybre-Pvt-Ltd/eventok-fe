import type { Booking } from '@/types';
import { bookingLabelKey } from '@/utils/booking-status';
import { canPay, paymentTag } from '@/utils/customer-bookings';

/** What a single booking row shows, resolved from the booking itself. */
export function describeBooking(booking: Booking) {
  const labelKey = bookingLabelKey(booking.status);
  const paymentDueOnRequest =
    canPay(booking) && booking.status !== 'payment_pending';
  return {
    labelKey,
    noteKey: `${labelKey}Note`,
    paymentTag: paymentTag(booking.paymentStatus),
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
