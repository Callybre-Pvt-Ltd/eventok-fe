import { useMemo, useState } from 'react';
import { useQuery } from '@tanstack/react-query';
import { useSearchParams } from 'react-router-dom';
import { FILTER_ALL } from '@/constants/admin';
import { useAdminTable } from '@/hooks/admin/use-admin-table';
import { usePaymentsSummary } from '@/hooks/admin/use-payments-summary';
import { adminService } from '@/services';
import type { AdminPayment } from '@/services/adminService';

export const PAYMENT_STATUS_FILTERS = [
  FILTER_ALL,
  'SUCCESS',
  'PENDING',
  'PROCESSING',
  'FAILED',
  'CANCELLED',
  'REFUNDED',
];

export function useAdminPayments() {
  const [searchParams, setSearchParams] = useSearchParams();
  const [status, setStatus] = useState(FILTER_ALL);
  const [refundTarget, setRefundTarget] = useState<AdminPayment | null>(null);
  const bookingId = searchParams.get('booking') ?? undefined;

  const summary = usePaymentsSummary();
  const table = useAdminTable<AdminPayment>({
    queryKey: 'admin-payments',
    filters: { status, bookingId },
    fetchPage: page => adminService.listPayments(page, { status, bookingId }),
  });

  const refundsQuery = useQuery({
    queryKey: ['admin-refunds', 'all'],
    queryFn: () => adminService.listAllRefunds(),
  });

  /** A payment stays SUCCESS until Razorpay settles the refund, so track it from refunds. */
  const refundState = useMemo(() => {
    const byPayment = new Map<
      string,
      { reserved: number; processing: boolean }
    >();
    for (const refund of refundsQuery.data ?? []) {
      if (refund.status === 'REJECTED') continue;
      const current = byPayment.get(refund.payment_id);
      byPayment.set(refund.payment_id, {
        reserved: (current?.reserved ?? 0) + Number(refund.amount),
        processing:
          Boolean(current?.processing) || refund.status !== 'COMPLETED',
      });
    }
    return byPayment;
  }, [refundsQuery.data]);

  const refundable = (payment: AdminPayment) =>
    payment.status === 'SUCCESS'
      ? Number(payment.amount) - (refundState.get(payment.id)?.reserved ?? 0)
      : 0;

  return {
    table,
    summary: summary.data,
    summaryFailed: summary.isError,
    status,
    setStatus,
    bookingId,
    clearBooking: () => setSearchParams({}, { replace: true }),
    refundsReady: refundsQuery.isSuccess,
    refundState,
    refundable,
    refundTarget,
    setRefundTarget,
  };
}
