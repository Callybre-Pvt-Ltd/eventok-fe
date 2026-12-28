import { useState } from 'react';
import { keepPreviousData, useQuery } from '@tanstack/react-query';
import { analyticsService } from '@/services';

export type VendorRangeDays = 7 | 30 | 90 | 365;

const DEFAULT_RANGE_DAYS: VendorRangeDays = 30;

const isoDay = (d: Date) => d.toISOString().slice(0, 10);

/** Last `days` days, inclusive of today (UTC, matching the backend). */
export function buildVendorRange(days: VendorRangeDays = DEFAULT_RANGE_DAYS) {
  const to = new Date();
  const from = new Date(to);
  from.setUTCDate(to.getUTCDate() - days);
  return { from: isoDay(from), to: isoDay(to) };
}

export function defaultVendorRange() {
  return buildVendorRange(DEFAULT_RANGE_DAYS);
}

export function useVendorAnalytics(initialDays: VendorRangeDays = 30) {
  const [rangeDays, setRangeDays] = useState<VendorRangeDays>(initialDays);
  const range = buildVendorRange(rangeDays);

  const query = useQuery({
    queryKey: ['admin-vendor-analytics', range.from, range.to],
    queryFn: async () => {
      const res = await analyticsService.getVendorAnalytics(
        range.from,
        range.to,
      );
      if (res.error) throw new Error(res.error);
      return res.data;
    },
    placeholderData: keepPreviousData,
  });

  return {
    data: query.data ?? null,
    rangeDays,
    setRangeDays,
    isFetching: query.isFetching,
    isError: query.isError,
    refetch: () => void query.refetch(),
  };
}
