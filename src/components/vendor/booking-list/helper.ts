import dayjs from 'dayjs';
import { ENV } from '@/config/env';
import type { Booking } from '@/types';
import {
  BOOKING_STATUS_COLOR,
  bookingAddress,
  vendorPaymentBadge,
  vendorStatusLabelKey,
} from '@/utils/vendor-bookings';

export function describeRow(booking: Booking) {
  return {
    ref: `#${booking.id.slice(0, 8)}`,
    address: bookingAddress(booking).primaryLine,
    eventDate: dayjs(booking.eventDate).format('DD MMM YYYY'),
    bookedOn: dayjs(booking.createdAt).format('DD MMM'),
    payment:
      ENV.paymentsEnabled || booking.paymentStatus
        ? vendorPaymentBadge(booking.paymentStatus)
        : null,
    statusKey: vendorStatusLabelKey(booking.status),
    statusColor: BOOKING_STATUS_COLOR[booking.status] ?? 'default',
  };
}
