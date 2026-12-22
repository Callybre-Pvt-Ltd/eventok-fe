import { useState } from 'react';
import { useQuery } from '@tanstack/react-query';
import { useMyVendor } from '@/hooks/vendor/use-my-vendor';
import { vendorService } from '@/services';
import type { ApiPayout } from '@/services/vendorService';

export const PAYOUTS_PAGE_SIZE = 10;

export const payoutAmount = (payout: ApiPayout): number =>
  Number(payout.vendor_amount ?? payout.amount) || 0;

const sum = (payouts: ApiPayout[]) =>
  payouts.reduce((total, payout) => total + payoutAmount(payout), 0);

export function useVendorEarnings() {
  const { vendorId } = useMyVendor();
  const [page, setPage] = useState(1);
  const query = useQuery({
    queryKey: ['vendor', 'payouts', vendorId],
    queryFn: async () => {
      const res = await vendorService.listAllMyPayouts();
      if (res.error) throw new Error(res.error);
      return res.data ?? [];
    },
    enabled: Boolean(vendorId),
  });

  const payouts = query.data ?? [];
  const total = sum(payouts);
  // Money counts as settled only once the transfer is marked paid.
  const settled = sum(payouts.filter(payout => payout.status === 'PAID'));

  return {
    items: payouts.slice(
      (page - 1) * PAYOUTS_PAGE_SIZE,
      page * PAYOUTS_PAGE_SIZE,
    ),
    count: payouts.length,
    page,
    setPage,
    stats: [
      { labelKey: 'vendor.totalEarnings', value: total },
      { labelKey: 'vendor.settledPayouts', value: settled },
      { labelKey: 'vendor.pendingPayouts', value: total - settled },
    ],
    isLoading: query.isLoading,
    isError: query.isError,
    refetch: () => void query.refetch(),
  };
}
