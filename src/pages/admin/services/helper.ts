import { useMemo, useState } from 'react';
import { useQuery } from '@tanstack/react-query';
import { ADMIN_PAGE_SIZE, FILTER_ALL } from '@/constants/admin';
import { useAdminTable } from '@/hooks/admin/use-admin-table';
import { useAdminVendorList } from '@/hooks/admin/use-admin-vendors';
import { useDebouncedValue } from '@/hooks/use-debounced-value';
import { categoryService, vendorService } from '@/services';
import type { AdminApiService } from '@/services/vendorService';

export const SERVICE_STATUS_FILTERS = [
  FILTER_ALL,
  'PUBLISHED',
  'DRAFT',
  'ARCHIVED',
];

const optional = (value: string) => (value === FILTER_ALL ? undefined : value);

export function useAdminServices() {
  const [search, setSearch] = useState('');
  const [status, setStatus] = useState(FILTER_ALL);
  const [categoryId, setCategoryId] = useState(FILTER_ALL);
  const [vendorId, setVendorId] = useState(FILTER_ALL);
  const [selected, setSelected] = useState<AdminApiService | null>(null);
  const q = useDebouncedValue(search).trim();
  const { vendorOptions } = useAdminVendorList();

  const { data: categories } = useQuery({
    queryKey: ['admin', 'categories'],
    queryFn: async () => {
      const res = await categoryService.listForAdmin();
      if (res.error) throw new Error(res.error);
      return res.data ?? [];
    },
  });

  const table = useAdminTable<AdminApiService>({
    queryKey: 'admin-services',
    filters: { q, status, categoryId, vendorId },
    fetchPage: async page => {
      const res = await vendorService.listAdminServices({
        page,
        page_size: ADMIN_PAGE_SIZE,
        q: q || undefined,
        status: optional(status),
        category_id: optional(categoryId),
        vendor_id: optional(vendorId),
      });
      if (res.error || !res.data) throw new Error(res.error ?? '');
      return res.data;
    },
  });

  const categoryNames = useMemo(
    () => new Map(categories?.map(c => [c.id, c.name])),
    [categories],
  );

  return {
    table,
    search,
    setSearch,
    status,
    setStatus,
    categoryId,
    setCategoryId,
    categoryOptions: (categories ?? []).map(c => ({
      value: c.id,
      label: c.name,
    })),
    categoryNames,
    vendorId,
    setVendorId,
    vendorOptions,
    selected,
    setSelected,
  };
}
