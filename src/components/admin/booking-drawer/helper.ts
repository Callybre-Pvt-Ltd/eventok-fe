import { useMutation, useQueryClient } from '@tanstack/react-query';
import { message } from 'antd';
import { useTranslation } from 'react-i18next';
import { adminService } from '@/services';
import type { Booking, BookingStatus } from '@/types';

export type BookingAction = 'confirm' | 'start' | 'complete' | 'cancel';

const TARGET: Record<BookingAction, { api: string; next: BookingStatus }> = {
  confirm: { api: 'CONFIRMED', next: 'confirmed' },
  start: { api: 'IN_PROGRESS', next: 'in_progress' },
  complete: { api: 'COMPLETED', next: 'completed' },
  cancel: { api: 'CANCELLED', next: 'cancelled' },
};

/** Mirrors the backend's transition table; anything else is refused by the API. */
const ALLOWED: Partial<Record<BookingStatus, BookingAction[]>> = {
  pending_vendor_acceptance: ['cancel', 'confirm'],
  payment_pending: ['cancel', 'confirm'],
  confirmed: ['cancel', 'start'],
  in_progress: ['complete'],
};

/** A booking change also moves payouts, reviews and the dashboard counters. */
const AFFECTED_QUERIES = [
  'admin-bookings',
  'admin-recent-bookings',
  'admin-stats',
  'admin-payouts',
  'admin-payouts-summary',
];

export function useBookingDrawer(
  booking: Booking | null,
  onChange: (booking: Booking) => void,
) {
  const { t } = useTranslation();
  const queryClient = useQueryClient();

  const mutation = useMutation({
    mutationFn: (change: { booking: Booking; action: BookingAction }) =>
      adminService.setBookingStatus(
        change.booking.id,
        TARGET[change.action].api,
      ),
    onSuccess: async (_data, change) => {
      message.success(t(`admin.bookingActions.${change.action}.success`));
      onChange({ ...change.booking, status: TARGET[change.action].next });
      await Promise.all(
        AFFECTED_QUERIES.map(key =>
          queryClient.invalidateQueries({ queryKey: [key] }),
        ),
      );
    },
    onError: (error: Error) => message.error(error.message),
  });

  const isPaid = booking?.paymentStatus === 'SUCCESS';

  /** The two actions whose consequences depend on whether money has been collected. */
  const promptKey = (action: BookingAction) => {
    if (action === 'cancel' && isPaid)
      return 'admin.bookingActions.cancel.paidPrompt';
    if (action === 'confirm' && !isPaid)
      return 'admin.bookingActions.confirm.unpaidPrompt';
    return `admin.bookingActions.${action}.prompt`;
  };

  return {
    actions: booking ? ALLOWED[booking.status] ?? [] : [],
    promptKey,
    needsRefund: booking?.status === 'cancelled' && isPaid,
    run: (action: BookingAction) =>
      booking && mutation.mutate({ booking, action }),
    pendingAction: mutation.isPending ? mutation.variables.action : null,
  };
}
