import { useState } from 'react';
import { FILTER_ALL } from '@/constants/admin';
import { useAdminTable } from '@/hooks/admin/use-admin-table';
import { useAdminVendorList } from '@/hooks/admin/use-admin-vendors';
import { adminService } from '@/services';
import type { AdminRefund } from '@/services/adminService';

export const REFUND_STATUS_FILTERS = [
  FILTER_ALL,
  'REQUESTED',
  'PROCESSING',
  'COMPLETED',
  'REJECTED',
];

export function useAdminRefunds() {
  const [status, setStatus] = useState(FILTER_ALL);
  const { vendorNames } = useAdminVendorList();
  const table = useAdminTable<AdminRefund>({
    queryKey: 'admin-refunds',
    filters: { status },
    fetchPage: page => adminService.listRefunds(page, { status }),
  });
  return { table, vendorNames, status, setStatus };
}
