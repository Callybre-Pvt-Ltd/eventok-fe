import { useMemo, useState } from 'react';
import { useQuery } from '@tanstack/react-query';
import { useTranslation } from 'react-i18next';
import { BUDGET_PRESETS } from '@/constants/catalog';
import { catalogService } from '@/services';
import type { CatalogCategory, CatalogEventType } from '@/types/catalog';

const CUSTOM_BUDGET = 'custom';

/** A short list is quicker to read than to search. */
const SEARCHABLE_FROM = 8;

export interface FiltersPanelProps {
  minPrice: number;
  maxPrice: number;
  selectedTags: string[];
  eventType: CatalogEventType | 'all';
  onPriceRangeChange: (min: number, max: number) => void;
  onTagToggle: (tag: string) => void;
}

export function useFiltersPanel({
  minPrice,
  maxPrice,
  eventType,
  onPriceRangeChange,
}: FiltersPanelProps) {
  const { t } = useTranslation();
  const [categorySearch, setCategorySearch] = useState('');

  const { data } = useQuery({
    queryKey: ['storefront', 'categories'],
    queryFn: async (): Promise<CatalogCategory[]> =>
      (await catalogService.getCategories()).data ?? [],
    staleTime: 5 * 60_000,
  });

  const eventCategories = useMemo(
    () =>
      (data ?? []).filter(
        category => eventType === 'all' || category.eventType === eventType,
      ),
    [data, eventType],
  );

  const term = categorySearch.trim().toLowerCase();

  return {
    categories: eventCategories.filter(category =>
      category.name.toLowerCase().includes(term),
    ),
    isSearchable: eventCategories.length >= SEARCHABLE_FROM,
    categorySearch,
    setCategorySearch,
    budgetOptions: BUDGET_PRESETS.map(preset => ({
      value: preset.id,
      label: t(preset.labelKey),
    })),
    budget:
      BUDGET_PRESETS.find(
        preset => preset.min === minPrice && preset.max === maxPrice,
      )?.id ?? CUSTOM_BUDGET,
    setBudget: (id: string) => {
      const preset = BUDGET_PRESETS.find(item => item.id === id);
      if (preset) onPriceRangeChange(preset.min, preset.max);
    },
  };
}
