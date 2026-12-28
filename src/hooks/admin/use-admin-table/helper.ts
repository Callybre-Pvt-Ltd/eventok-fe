import { useEffect, useState } from 'react';
import { keepPreviousData, useQuery } from '@tanstack/react-query';
import { ADMIN_PAGE_SIZE } from '@/constants/admin';
import type { AdminPage } from '@/services/adminService';

interface AdminTableOptions<T> {
  queryKey: string;
  filters: Record<string, string | undefined>;
  fetchPage: (page: number) => Promise<AdminPage<T>>;
}

/**
 * Server-paged admin list. Changing a filter goes back to page 1, and the previous rows
 * stay on screen while the next ones load.
 */
export function useAdminTable<T>({
  queryKey,
  filters,
  fetchPage,
}: AdminTableOptions<T>) {
  const filterKey = JSON.stringify(filters);
  const [position, setPosition] = useState({ filterKey, page: 1 });
  const page = position.filterKey === filterKey ? position.page : 1;

  const query = useQuery({
    queryKey: [queryKey, filters, page],
    queryFn: () => fetchPage(page),
    placeholderData: keepPreviousData,
  });

  const total = query.data?.total ?? 0;
  const lastPage = Math.max(1, Math.ceil(total / ADMIN_PAGE_SIZE));

  useEffect(() => {
    if (query.isSuccess && !query.isPlaceholderData && page > lastPage) {
      setPosition({ filterKey, page: lastPage });
    }
  }, [query.isSuccess, query.isPlaceholderData, page, lastPage, filterKey]);

  return {
    rows: query.data?.items ?? [],
    isFetching: query.isFetching,
    error: query.data ? null : query.error,
    refetch: () => void query.refetch(),
    pagination: {
      current: page,
      pageSize: ADMIN_PAGE_SIZE,
      total,
      showSizeChanger: false,
      onChange: (next: number) => setPosition({ filterKey, page: next }),
    },
  };
}

export type AdminTable<T> = ReturnType<typeof useAdminTable<T>>;
