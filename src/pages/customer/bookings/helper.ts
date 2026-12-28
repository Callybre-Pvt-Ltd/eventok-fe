import { useMemo, useState } from 'react';
import { useQuery } from '@tanstack/react-query';
import { useSearchParams } from 'react-router-dom';
import { useAuth } from '@/hooks/auth/use-auth';
import { bookingService } from '@/services';

export const BOOKINGS_PAGE_SIZE = 10;

const pageOf = <T>(items: T[], page: number) =>
  items.slice((page - 1) * BOOKINGS_PAGE_SIZE, page * BOOKINGS_PAGE_SIZE);

export function useCustomerBookings() {
  const { session } = useAuth();
  const userId = session?.user.id ?? '';
  const [searchParams, setSearchParams] = useSearchParams();
  const [groupPage, setGroupPage] = useState(1);
  const [bookingPage, setBookingPage] = useState(1);

  const consolidatedQuery = useQuery({
    queryKey: ['customer-consolidated-bookings', userId],
    queryFn: async () => {
      const res = await bookingService.getConsolidatedBookings();
      if (res.error) throw new Error(res.error);
      return res.data ?? [];
    },
    enabled: Boolean(userId),
  });

  const query = useQuery({
    queryKey: ['customer-bookings', userId],
    queryFn: async () => {
      const res = await bookingService.getCustomerBookings(userId);
      if (res.error) throw new Error(res.error);
      return res.data ?? [];
    },
    enabled: Boolean(userId),
  });

  const groups = useMemo(
    () => consolidatedQuery.data ?? [],
    [consolidatedQuery.data],
  );

  const bookingsById = useMemo(
    () => new Map((query.data ?? []).map(booking => [booking.id, booking])),
    [query.data],
  );

  const bookings = useMemo(() => {
    const groupedIds = new Set(
      groups.flatMap(group => group.items.map(item => item.booking_id)),
    );
    return (query.data ?? []).filter(
      booking => !groupedIds.has(booking.id) && !booking.consolidatedBookingId,
    );
  }, [groups, query.data]);

  const dismissConfirmed = () => {
    const next = new URLSearchParams(searchParams);
    next.delete('confirmed');
    setSearchParams(next, { replace: true });
  };

  return {
    groups: pageOf(groups, groupPage),
    groupTotal: groups.length,
    groupPage,
    setGroupPage,
    bookings: pageOf(bookings, bookingPage),
    bookingTotal: bookings.length,
    bookingPage,
    setBookingPage,
    bookingsById,
    confirmedRef: searchParams.get('confirmed'),
    dismissConfirmed,
    isLoading: query.isLoading || consolidatedQuery.isLoading,
    error: query.error || consolidatedQuery.error,
    refetch: () => {
      void consolidatedQuery.refetch();
      void query.refetch();
    },
  };
}
