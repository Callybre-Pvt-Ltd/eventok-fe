import { useState } from 'react';
import { useMutation, useQueryClient } from '@tanstack/react-query';
import { message } from 'antd';
import { useTranslation } from 'react-i18next';
import { FILTER_ALL } from '@/constants/admin';
import { useAdminTable } from '@/hooks/admin/use-admin-table';
import { useAdminVendorList } from '@/hooks/admin/use-admin-vendors';
import { adminService } from '@/services';
import type { AdminReview } from '@/services/adminService';

export const REVIEW_FILTERS = ['PENDING', 'PUBLISHED', 'REJECTED', FILTER_ALL];
export const REVIEW_DECISIONS = ['REJECTED', 'PUBLISHED'] as const;
export type ReviewDecision = (typeof REVIEW_DECISIONS)[number];

export function useAdminReviews() {
  const { t } = useTranslation();
  const queryClient = useQueryClient();
  const [status, setStatus] = useState(REVIEW_FILTERS[0]);
  const { vendorNames } = useAdminVendorList();

  const table = useAdminTable<AdminReview>({
    queryKey: 'admin-reviews',
    filters: { status },
    fetchPage: page => adminService.listReviews(page, { status }),
  });

  const mutation = useMutation({
    mutationFn: ({ id, decision }: { id: string; decision: ReviewDecision }) =>
      adminService.moderateReview(id, decision),
    onSuccess: async (_data, { decision }) => {
      message.success(t(`admin.reviewDecisions.${decision}.success`));
      await Promise.all(
        ['admin-reviews', 'admin-stats'].map(key =>
          queryClient.invalidateQueries({ queryKey: [key] }),
        ),
      );
    },
    onError: (error: Error) => message.error(error.message),
  });

  return {
    table,
    vendorNames,
    status,
    setStatus,
    moderate: mutation.mutate,
    isModerating: (id: string, decision: ReviewDecision) =>
      mutation.isPending &&
      mutation.variables.id === id &&
      mutation.variables.decision === decision,
  };
}
