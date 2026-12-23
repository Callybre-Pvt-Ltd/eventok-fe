import { keepPreviousData, useQuery } from '@tanstack/react-query';
import { useRecentlyViewed } from '@/hooks/storefront/use-recently-viewed';
import { catalogService } from '@/services';
import { toStripItems } from '@/utils/storefront/recommendations';

const SHOWN = 8;
const WORTH_SHOWING = 2;

export function useRecentlyViewedStrip(exclude?: string) {
  const { viewed } = useRecentlyViewed();
  const ids = viewed.filter(id => id !== exclude).slice(0, SHOWN);

  const { data } = useQuery({
    queryKey: ['storefront', 'recently-viewed', ids],
    queryFn: () => catalogService.getManyBySlug(ids),
    enabled: ids.length >= WORTH_SHOWING,
    placeholderData: keepPreviousData,
    staleTime: 5 * 60_000,
  });

  // A single card is what the visitor just saw, not a list worth showing.
  return ids.length >= WORTH_SHOWING ? toStripItems(data ?? []) : [];
}
