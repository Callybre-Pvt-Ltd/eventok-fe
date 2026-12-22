import { useMemo } from 'react';
import { useQuery } from '@tanstack/react-query';
import { useAdminStats } from '@/hooks/admin/use-admin-stats';
import { useAdminVendorList } from '@/hooks/admin/use-admin-vendors';
import { usePaymentsSummary } from '@/hooks/admin/use-payments-summary';
import { useAuth } from '@/hooks/auth/use-auth';
import { bookingService } from '@/services';

const FEED_SIZE = 5;

export function useAdminDashboard() {
  const { session } = useAuth();
  const stats = useAdminStats();
  const summary = usePaymentsSummary();
  const { query: vendors } = useAdminVendorList();

  const bookings = useQuery({
    queryKey: ['admin-recent-bookings'],
    queryFn: async () => {
      const res = await bookingService.getAdminBookings({
        pageSize: FEED_SIZE,
      });
      if (res.error || !res.data) throw new Error(res.error ?? '');
      return res.data.items;
    },
  });

  /** Oldest first: whoever has waited longest is next. */
  const waitingVendors = useMemo(
    () =>
      (vendors.data ?? [])
        .filter(v => v.status === 'pending' || v.status === 'under_review')
        .sort((a, b) => (a.createdAt ?? '').localeCompare(b.createdAt ?? '')),
    [vendors.data],
  );

  return {
    isSuperAdmin: session?.user.role === 'super_admin',
    stats,
    collected: summary.data?.gross_revenue,
    vendors,
    waitingVendors: waitingVendors.slice(0, FEED_SIZE),
    waitingCount: waitingVendors.length,
    bookings,
  };
}
