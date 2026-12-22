import { useMemo, useState } from 'react';
import type { VendorAnalytics } from '@/services/miscService';

export function useVendorTrend(data: VendorAnalytics) {
  const [trendMode, setTrendMode] = useState<'daily' | 'cumulative'>('daily');

  const trendData = useMemo(() => {
    let running = 0;
    return data.registrations.map(point => {
      running += point.count;
      return {
        label: point.date.slice(5),
        fullDate: point.date,
        count: point.count,
        cumulative: running,
      };
    });
  }, [data.registrations]);

  return { trendData, trendMode, setTrendMode };
}
