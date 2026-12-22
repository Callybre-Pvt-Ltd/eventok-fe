import type { Booking } from '@/types';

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
    canStart: booking.status === 'confirmed',
    canCancel: booking.status === 'confirmed',
    busyKind,
    disabled: Boolean(handlers.pendingId),
  };
}
