import dayjs from 'dayjs';
import { ENV } from '@/config/env';
import type { Booking } from '@/types';
import {
  BOOKING_STATUS_COLOR,
  bookingAddress,
  paidAmount,
  vendorPaymentBadge,
  vendorStatusLabelKey,
} from '@/utils/vendor-bookings';

interface CustomizationSelection {
  objectName: string;
  colors?: string[];
  colorNames?: string[];
}

interface BookingCustomization {
  combinationName?: string;
  previewUrl?: string;
  selections?: CustomizationSelection[];
}

export function describeBookingDetails(booking: Booking) {
  const customization = (booking.customizations ?? {}) as BookingCustomization;
  const paid = paidAmount(booking);
  const total = Number(booking.totalAmount) || 0;
  const refunded = (booking.paymentStatus ?? '').toUpperCase() === 'REFUNDED';
  return {
    ref: `#${booking.id.slice(0, 8)}`,
    address: bookingAddress(booking),
    bookedOn: dayjs(booking.createdAt).format('DD MMM YYYY, h:mm A'),
    eventDate: dayjs(booking.eventDate).format('DD MMMM YYYY'),
    payment: vendorPaymentBadge(booking.paymentStatus),
    statusKey: vendorStatusLabelKey(booking.status),
    statusColor: BOOKING_STATUS_COLOR[booking.status] ?? 'default',
    isClosed: booking.status === 'rejected' || booking.status === 'cancelled',
    showPayment: ENV.paymentsEnabled || paid > 0 || refunded,
    total,
    advance: Number(booking.advanceAmount) || 0,
    paid,
    remaining: Math.max(0, total - paid),
    refundKey: refunded
      ? 'vendor.refundDone'
      : paid > 0
      ? 'vendor.refundInProgress'
      : null,
    customization: {
      ...customization,
      selections: Array.isArray(customization.selections)
        ? customization.selections
        : [],
    },
  };
}
