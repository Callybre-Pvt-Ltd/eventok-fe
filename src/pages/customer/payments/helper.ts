import { useMemo } from 'react';
import { useQuery } from '@tanstack/react-query';
import { useAuth } from '@/hooks/auth/use-auth';
import { paymentService } from '@/services';

export function useCustomerPayments() {
  const { session } = useAuth();
  const userId = session?.user.id ?? '';
  const query = useQuery({
    queryKey: ['payments', userId],
    queryFn: () => paymentService.getHistory(userId),
    enabled: !!userId,
  });

  const payments = useMemo(() => query.data?.data ?? [], [query.data?.data]);

  const summary = useMemo(() => {
    const totalPaid = payments
      .filter(p => p.status === 'completed')
      .reduce((sum, p) => sum + p.amount, 0);
    const totalPending = payments
      .filter(p => p.status === 'pending')
      .reduce((sum, p) => sum + p.amount, 0);
    const totalRefunded = payments
      .filter(p => p.status === 'refunded')
      .reduce((sum, p) => sum + p.amount, 0);
    return { totalPaid, totalPending, totalRefunded };
  }, [payments]);

  return {
    payments,
    summary,
    isLoading: query.isLoading,
  };
}
