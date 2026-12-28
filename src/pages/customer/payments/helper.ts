import { useMemo, useState } from 'react';
import { useQuery } from '@tanstack/react-query';
import {
  CheckCircle2,
  Clock,
  RotateCcw,
  XCircle,
  type LucideIcon,
} from 'lucide-react';
import { useAuth } from '@/hooks/auth/use-auth';
import { paymentService } from '@/services';
import type { PaymentStatus, PaymentType } from '@/types';

export const PAYMENTS_PAGE_SIZE = 10;

type PaymentTone = 'success' | 'warning' | 'info' | 'error';

export const PAYMENT_VIEW: Record<
  PaymentStatus,
  { tone: PaymentTone; icon: LucideIcon; labelKey: string }
> = {
  completed: {
    tone: 'success',
    icon: CheckCircle2,
    labelKey: 'customer.paymentStatusPaid',
  },
  refunded: {
    tone: 'info',
    icon: RotateCcw,
    labelKey: 'customer.paymentStatusRefunded',
  },
  failed: {
    tone: 'error',
    icon: XCircle,
    labelKey: 'customer.paymentStatusFailed',
  },
  pending: {
    tone: 'warning',
    icon: Clock,
    labelKey: 'customer.paymentStatusPending',
  },
};

export const PAYMENT_TYPE_KEYS: Record<PaymentType, string> = {
  advance: 'customer.paymentTypeAdvance',
  full: 'customer.paymentTypeFull',
  refund: 'customer.paymentTypeRefund',
};

export function useCustomerPayments() {
  const { session } = useAuth();
  const userId = session?.user.id ?? '';
  const [page, setPage] = useState(1);
  const query = useQuery({
    queryKey: ['payments', userId],
    queryFn: async () => {
      const res = await paymentService.getHistory(userId);
      if (res.error) throw new Error(res.error);
      return res.data ?? [];
    },
    enabled: Boolean(userId),
  });

  const payments = useMemo(() => query.data ?? [], [query.data]);

  const summary = useMemo(() => {
    const sumOf = (status: PaymentStatus) =>
      payments
        .filter(payment => payment.status === status)
        .reduce((sum, payment) => sum + payment.amount, 0);
    return {
      totalPaid: sumOf('completed'),
      totalPending: sumOf('pending'),
      totalRefunded: sumOf('refunded'),
    };
  }, [payments]);

  return {
    payments: payments.slice(
      (page - 1) * PAYMENTS_PAGE_SIZE,
      page * PAYMENTS_PAGE_SIZE,
    ),
    total: payments.length,
    page,
    setPage,
    summary,
    isLoading: query.isLoading,
    isError: query.isError,
    refetch: () => void query.refetch(),
  };
}
