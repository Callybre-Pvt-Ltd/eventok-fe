import dayjs from 'dayjs';
import { ENV } from '@/config/env';
import { normalizeAddressSnapshot } from '@/services/addressService';
import type { Booking, ConsolidatedBooking } from '@/types';
import { paymentTag } from '@/utils/customer-bookings';

/** Joins a one-click request with the full booking behind each of its items. */
export function describeGroup(
  group: ConsolidatedBooking,
  bookingsById: Map<string, Booking>,
) {
  const snapshot = normalizeAddressSnapshot(group.address_snapshot);
  return {
    advance: ENV.paymentsEnabled ? Number(group.advance_amount) || 0 : 0,
    address:
      snapshot?.formattedAddress ||
      [group.venue_address, group.location, group.pincode]
        .filter(Boolean)
        .join(', '),
    contactLine: [snapshot?.fullName, snapshot?.mobileNumber]
      .filter(Boolean)
      .join(' · '),
    items: group.items.map(item => {
      const booking = bookingsById.get(item.booking_id);
      const movedTo =
        booking && !dayjs(booking.eventDate).isSame(group.event_date, 'day')
          ? dayjs(booking.eventDate).format('DD MMM YYYY')
          : null;
      return {
        ...item,
        booking,
        movedTo,
        paymentTag: paymentTag(item.payment_status),
      };
    }),
  };
}
