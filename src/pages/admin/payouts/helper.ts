import { useState } from 'react';
import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import { message } from 'antd';
import { useTranslation } from 'react-i18next';
import { FILTER_ALL } from '@/constants/admin';
import { useAdminTable } from '@/hooks/admin/use-admin-table';
import { useAdminVendorList } from '@/hooks/admin/use-admin-vendors';
import { adminService } from '@/services';
import type { AdminPayout, PayoutStatus } from '@/services/adminService';

export const PAYOUT_FILTERS = [
  FILTER_ALL,
  'PENDING',
  'APPROVED',
  'PROCESSING',
  'PAID',
];

export const NEXT_STATUS: Partial<Record<PayoutStatus, PayoutStatus>> = {
  PENDING: 'APPROVED',
  APPROVED: 'PROCESSING',
  PROCESSING: 'PAID',
};

export function useAdminPayouts() {
  const { t } = useTranslation();
  const queryClient = useQueryClient();
  const [status, setStatus] = useState(FILTER_ALL);
  const { vendorNames } = useAdminVendorList();

  const table = useAdminTable<AdminPayout>({
    queryKey: 'admin-payouts',
    filters: { status },
    fetchPage: page => adminService.listPayouts(page, { status }),
  });

  const summary = useQuery({
    queryKey: ['admin-payouts-summary'],
    queryFn: () => adminService.getPayoutsSummary(),
  });

  const mutation = useMutation({
    mutationFn: ({ id, next }: { id: string; next: PayoutStatus }) =>
      adminService.setPayoutStatus(id, next),
    onSuccess: async (_data, { next }) => {
      message.success(t(`admin.payoutSteps.${next}.success`));
      await Promise.all(
        ['admin-payouts', 'admin-payouts-summary', 'admin-stats'].map(key =>
          queryClient.invalidateQueries({ queryKey: [key] }),
        ),
      );
    },
    onError: (error: Error) => message.error(error.message),
  });

  return {
    table,
    vendorNames,
    summary: summary.data,
    status,
    setStatus,
    advance: mutation.mutate,
    advancingId: mutation.isPending ? mutation.variables.id : null,
  };
}
