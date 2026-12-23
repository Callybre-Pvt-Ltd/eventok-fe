import { useState } from 'react';
import { useQuery } from '@tanstack/react-query';
import { catalogService } from '@/services';

export function useCategoriesPage() {
  const [search, setSearch] = useState('');

  const query = useQuery({
    queryKey: ['storefront', 'categories'],
    queryFn: async () => (await catalogService.getCategories()).data ?? [],
    staleTime: 5 * 60_000,
  });

  const term = search.trim().toLowerCase();

  return {
    categories: (query.data ?? []).filter(category =>
      category.name.toLowerCase().includes(term),
    ),
    search,
    setSearch,
    isLoading: query.isLoading,
    isError: query.isError,
    retry: () => void query.refetch(),
  };
}
