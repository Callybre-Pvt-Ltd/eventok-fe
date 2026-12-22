import { useMemo } from 'react';
import { useQuery } from '@tanstack/react-query';
import { vendorService } from '@/services';

/** Every vendor, shared by the vendor list, the vendor filters and the name lookups. */
export function useAdminVendorList() {
  const query = useQuery({
    queryKey: ['admin-vendors'],
    queryFn: async () => {
      const res = await vendorService.getAdminVendors();
      if (res.error) throw new Error(res.error);
      return res.data ?? [];
    },
  });

  const vendorNames = useMemo(
    () => new Map(query.data?.map(v => [v.id, v.businessName])),
    [query.data],
  );

  const vendorOptions = useMemo(
    () =>
      (query.data ?? [])
        .map(v => ({ value: v.id, label: v.businessName }))
        .sort((a, b) => a.label.localeCompare(b.label)),
    [query.data],
  );

  return { query, vendorNames, vendorOptions };
}
