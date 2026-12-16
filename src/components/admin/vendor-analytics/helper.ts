import { useQuery } from '@tanstack/react-query';
import { analyticsService } from '@/services';

const DEFAULT_RANGE_DAYS = 30;

const isoDay = (d: Date) => d.toISOString().slice(0, 10);

/** Last `DEFAULT_RANGE_DAYS` days, inclusive of today (UTC, matching the backend). */
export function defaultVendorRange() {
  const to = new Date();
  const from = new Date(to);
  from.setUTCDate(to.getUTCDate() - DEFAULT_RANGE_DAYS);
  return { from: isoDay(from), to: isoDay(to) };
}

export function useVendorAnalytics(range = defaultVendorRange()) {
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
  });

  return {
    data: query.data ?? null,
    isLoading: query.isLoading,
    isError: query.isError,
  };
}
