import { useQuery } from '@tanstack/react-query';
import { adminService } from '@/services';

export function usePaymentsSummary() {
  return useQuery({
    queryKey: ['admin-payments-summary'],
    queryFn: () => adminService.getPaymentsSummary(),
  });
}
