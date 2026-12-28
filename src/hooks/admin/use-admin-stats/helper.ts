import { useQuery } from '@tanstack/react-query';
import { adminService } from '@/services';

/** Counters behind the dashboard and the sidebar's "waiting for you" badges. */
export function useAdminStats(enabled = true) {
  return useQuery({
    queryKey: ['admin-stats'],
    queryFn: () => adminService.getStats(),
    enabled,
  });
}
