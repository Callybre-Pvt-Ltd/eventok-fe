import { useQuery } from '@tanstack/react-query';
import { DEFAULT_CATEGORY_TILES } from '@/constants/catalog';
import { catalogService } from '@/services';

export function useHomeIntro() {
  const { data } = useQuery({
    queryKey: ['storefront', 'categories'],
    queryFn: async () => (await catalogService.getCategories()).data ?? [],
    staleTime: 5 * 60_000,
  });
  return data?.length ? data : DEFAULT_CATEGORY_TILES;
}
