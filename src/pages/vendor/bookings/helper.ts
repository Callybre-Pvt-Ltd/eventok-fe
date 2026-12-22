import { useMemo, useState } from 'react';
import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import { message } from 'antd';
import { useTranslation } from 'react-i18next';
import type { WithdrawTarget } from '@/components/vendor/booking-withdraw-modal/helper';
import { useMyVendor } from '@/hooks/vendor/use-my-vendor';
import { bookingService } from '@/services';
import type { Booking, BookingStatus, ServiceResponse } from '@/types';
import { bookingAddress } from '@/utils/vendor-bookings';

export const VENDOR_BOOKINGS_PAGE_SIZE = 10;

const AFFECTED_QUERIES = [
  ['vendor-bookings'],
  ['customer-bookings'],
  ['customer-consolidated-bookings'],
  ['admin', 'bookings'],
];

type BookingDecision =
  | { kind: 'accept' | 'start'; bookingId: string }
  | { kind: 'reject' | 'cancel'; bookingId: string; reason: string };

const DECISION_SUCCESS_KEYS: Record<BookingDecision['kind'], string> = {
  accept: 'vendor.approveSuccess',
  start: 'vendor.startSuccess',
  reject: 'vendor.rejectSuccess',
  cancel: 'vendor.cancelSuccess',
};

const sendDecision = (
  decision: BookingDecision,
): Promise<ServiceResponse<Booking>> => {
  switch (decision.kind) {
    case 'accept':
      return bookingService.vendorAccept(decision.bookingId);
    case 'start':
      return bookingService.updateStatus(decision.bookingId, 'in_progress');
    case 'reject':
      return bookingService.vendorReject(decision.bookingId, decision.reason);
    case 'cancel':
      return bookingService.vendorCancel(decision.bookingId, decision.reason);
  }
};

export function useVendorBookings() {
  const { t } = useTranslation();
  const queryClient = useQueryClient();
  const vendorState = useMyVendor();
  const { vendorId } = vendorState;

  const query = useQuery({
    queryKey: ['vendor-bookings', vendorId],
    queryFn: async () => {
      const res = await bookingService.getVendorBookings(vendorId);
      if (res.error) throw new Error(res.error);
      return res.data ?? [];
    },
    enabled: Boolean(vendorId),
  });

  const [statusFilter, setStatusFilter] = useState<BookingStatus | 'all'>(
    'all',
  );
  const [search, setSearch] = useState('');
  const [page, setPage] = useState(1);
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const [withdrawTarget, setWithdrawTarget] = useState<WithdrawTarget | null>(
    null,
  );

  const bookings = useMemo(() => query.data ?? [], [query.data]);

  const filtered = useMemo(() => {
    const term = search.trim().toLowerCase();
    return bookings.filter(booking => {
      if (statusFilter !== 'all' && booking.status !== statusFilter) {
        return false;
      }
      if (!term) return true;
      return [
        booking.customerName,
        booking.serviceName,
        booking.consolidatedReference,
        bookingAddress(booking).primaryLine,
        booking.id,
      ].some(text => text?.toLowerCase().includes(term));
    });
  }, [bookings, search, statusFilter]);

  const decide = useMutation({
    mutationFn: async (decision: BookingDecision) => {
      const res = await sendDecision(decision);
      if (res.error) throw new Error(res.error);
    },
    onSuccess: (_, decision) => {
      message.success(t(DECISION_SUCCESS_KEYS[decision.kind]));
      setWithdrawTarget(null);
      setSelectedId(null);
    },
    onError: (error: Error) => message.error(error.message),
    // Also after a failure: the customer may have changed the booking meanwhile.
    onSettled: () =>
      Promise.all(
        AFFECTED_QUERIES.map(queryKey =>
          queryClient.invalidateQueries({ queryKey }),
        ),
      ),
  });

  const pending = decide.isPending ? decide.variables : null;

  return {
    bookings: filtered.slice(
      (page - 1) * VENDOR_BOOKINGS_PAGE_SIZE,
      page * VENDOR_BOOKINGS_PAGE_SIZE,
    ),
    total: filtered.length,
    hasBookings: bookings.length > 0,
    page,
    setPage,
    isLoading: vendorState.isLoading || query.isLoading,
    isError: query.isError || (vendorState.isError && !vendorId),
    refetch: () => {
      vendorState.refetch();
      if (vendorId) void query.refetch();
    },
    statusFilter,
    changeStatusFilter: (next: BookingStatus | 'all') => {
      setStatusFilter(next);
      setPage(1);
    },
    search,
    changeSearch: (next: string) => {
      setSearch(next);
      setPage(1);
    },
    selected: bookings.find(booking => booking.id === selectedId) ?? null,
    openDetails: (booking: Booking) => setSelectedId(booking.id),
    closeDetails: () => setSelectedId(null),
    actions: {
      pendingId: pending?.bookingId ?? null,
      pendingKind: pending?.kind ?? null,
      accept: (booking: Booking) =>
        decide.mutate({ kind: 'accept', bookingId: booking.id }),
      start: (booking: Booking) =>
        decide.mutate({ kind: 'start', bookingId: booking.id }),
      reject: (booking: Booking) =>
        setWithdrawTarget({ kind: 'reject', booking }),
      cancel: (booking: Booking) =>
        setWithdrawTarget({ kind: 'cancel', booking }),
    },
    withdrawTarget,
    closeWithdraw: () => setWithdrawTarget(null),
    confirmWithdraw: (reason: string) => {
      if (withdrawTarget) {
        decide.mutate({
          kind: withdrawTarget.kind,
          bookingId: withdrawTarget.booking.id,
          reason,
        });
      }
    },
  };
}
