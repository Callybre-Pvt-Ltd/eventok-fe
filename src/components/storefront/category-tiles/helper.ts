import { useState } from 'react';
import { useQuery } from '@tanstack/react-query';
import { useTranslation } from 'react-i18next';
import {
  DEFAULT_CATEGORY_TILES,
  EVENT_TYPE_FILTERS,
} from '@/constants/catalog';
import { ROUTES } from '@/constants/routes';
import { catalogService } from '@/services';
import type { CatalogEventType } from '@/types/catalog';

export function useCategoryTiles(limit?: number) {
  const { t } = useTranslation();
  const [filter, setFilter] = useState<CatalogEventType | 'all'>('all');

  const { data } = useQuery({
    queryKey: ['storefront', 'categories'],
    queryFn: async () => (await catalogService.getCategories()).data ?? [],
    staleTime: 5 * 60_000,
  });

  const all = data?.length ? data : DEFAULT_CATEGORY_TILES;
  const shopHref =
    filter === 'all' ? ROUTES.SHOP : `${ROUTES.SHOP}?event=${filter}`;

  return {
    categories: all
      .filter(category => filter === 'all' || category.eventType === filter)
      .slice(0, limit),
    filters: EVENT_TYPE_FILTERS.filter(
      option =>
        option.value === 'all' ||
        all.some(category => category.eventType === option.value),
    ).map(option => ({ value: option.value, label: t(option.labelKey) })),
    filter,
    setFilter,
    shopHref,
  };
}
