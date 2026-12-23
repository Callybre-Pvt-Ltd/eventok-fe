import dayjs from 'dayjs';
import type { Booking } from '@/types';

/** Setup often begins the evening before, so the server allows a start from then. */
const canStartToday = (booking: Booking) =>
  !dayjs(booking.eventDate).subtract(1, 'day').isAfter(dayjs(), 'day');

export interface VendorBookingActionHandlers {
  pendingId: string | null;
  pendingKind: 'accept' | 'start' | 'reject' | 'cancel' | null;
  accept: (booking: Booking) => void;
  start: (booking: Booking) => void;
  reject: (booking: Booking) => void;
  cancel: (booking: Booking) => void;
}

export function describeActions(
  booking: Booking,
  handlers: VendorBookingActionHandlers,
) {
  const busyKind =
    handlers.pendingId === booking.id ? handlers.pendingKind : null;
  return {
    canDecide: booking.status === 'pending_vendor_acceptance',
    canStart: booking.status === 'confirmed' && canStartToday(booking),
    canCancel: booking.status === 'confirmed',
    busyKind,
    disabled: Boolean(handlers.pendingId),
  };
}
