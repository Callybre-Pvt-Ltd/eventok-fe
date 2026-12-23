import { useCallback, useMemo, useState } from 'react';
import { keepPreviousData, useQuery } from '@tanstack/react-query';
import { useTranslation } from 'react-i18next';
import { useParams, useSearchParams } from 'react-router-dom';
import { usePageSeo } from '@/hooks/seo/use-page-seo';
import {
  CATALOG_MAX_PRICE,
  EVENT_TYPE_FILTERS,
  SORT_OPTIONS,
} from '@/constants/catalog';
import { useGuide } from '@/components/storefront/guide-article/helper';
import { ROUTES } from '@/constants/routes';
import { useDebouncedValue } from '@/hooks/use-debounced-value';
import { catalogService } from '@/services';
import type { CatalogEventType, CatalogSortOption } from '@/types/catalog';
import { breadcrumbSchema, faqSchema, listSchema } from '@/utils/seo';
import { formatPrice } from '@/utils/storefront/pricing';

const PAGE_STEP = 24;
const FULL_PAGE = 9;

export interface ActiveFilterChip {
  key: string;
  label: string;
  onRemove: () => void;
}

export function useShopPage() {
  const { t } = useTranslation();
  const [params, setParams] = useSearchParams();
  const { slug: categorySlug } = useParams<{ slug?: string }>();

  const search = params.get('q') ?? '';
  const eventType = (params.get('event') ?? 'all') as CatalogEventType | 'all';
  const minPrice = Math.max(0, Number(params.get('min') ?? 0) || 0);
  const rawMax = params.get('max');
  const maxPrice =
    rawMax !== null
      ? Math.min(CATALOG_MAX_PRICE, Math.max(minPrice, Number(rawMax) || 0))
      : CATALOG_MAX_PRICE;
  const sort = (params.get('sort') ?? 'recommended') as CatalogSortOption;
  const selectedTags = useMemo(
    () => params.getAll('tag').filter(Boolean),
    [params],
  );

  const { data: categories } = useQuery({
    queryKey: ['storefront', 'categories'],
    queryFn: async () => (await catalogService.getCategories()).data ?? [],
    staleTime: 5 * 60_000,
  });

  // Debounce free-text search and budget sliders so dragging or typing stays smooth.
  const debouncedSearch = useDebouncedValue(search, 300);
  const debouncedMinPrice = useDebouncedValue(minPrice, 250);
  const debouncedMaxPrice = useDebouncedValue(maxPrice, 250);

  const {
    data: fetched,
    isLoading,
    isFetching,
    isError,
    refetch,
  } = useQuery({
    queryKey: [
      'storefront',
      'shop',
      {
        search: debouncedSearch,
        categorySlug,
        minPrice: debouncedMinPrice,
        maxPrice: debouncedMaxPrice,
        sort,
      },
    ],
    queryFn: async () => {
      const res = await catalogService.list({
        search: debouncedSearch,
        categorySlug,
        minPrice: debouncedMinPrice,
        maxPrice: debouncedMaxPrice,
        sort,
      });
      if (res.error) throw new Error(res.error);
      return { items: res.data ?? [], isClosestMatch: res.isClosestMatch };
    },
    placeholderData: keepPreviousData,
  });

  const services = useMemo(
    () =>
      (fetched?.items ?? []).filter(item => {
        if (eventType !== 'all' && item.eventType !== eventType) return false;
        if (
          selectedTags.length > 0 &&
          !selectedTags.some(tag => item.tags.includes(tag))
        ) {
          return false;
        }
        return true;
      }),
    [eventType, fetched, selectedTags],
  );

  const update = useCallback(
    (mutate: (next: URLSearchParams) => void) => {
      const next = new URLSearchParams(params);
      mutate(next);
      setParams(next, { replace: true });
    },
    [params, setParams],
  );

  const setSearch = useCallback(
    (value: string) =>
      update(next => {
        if (!value) next.delete('q');
        else next.set('q', value);
      }),
    [update],
  );

  const setEventType = useCallback(
    (value: CatalogEventType | 'all') =>
      update(next => {
        if (value === 'all') next.delete('event');
        else next.set('event', value);
      }),
    [update],
  );

  const setPriceRange = useCallback(
    (min: number, max: number) =>
      update(next => {
        if (min <= 0) next.delete('min');
        else next.set('min', String(min));
        if (max >= CATALOG_MAX_PRICE) next.delete('max');
        else next.set('max', String(max));
      }),
    [update],
  );

  const setSort = useCallback(
    (value: CatalogSortOption) =>
      update(next => {
        if (value === 'recommended') next.delete('sort');
        else next.set('sort', value);
      }),
    [update],
  );

  const toggleTag = useCallback(
    (tag: string) =>
      update(next => {
        const current = next.getAll('tag');
        next.delete('tag');
        const toggled = current.includes(tag)
          ? current.filter(item => item !== tag)
          : [...current, tag];
        toggled.forEach(item => next.append('tag', item));
      }),
    [update],
  );

  const reset = useCallback(
    () => setParams(new URLSearchParams(), { replace: true }),
    [setParams],
  );

  const category = (categories ?? []).find(item => item.slug === categorySlug);
  const guide = useGuide(categorySlug ?? '');
  const isWholeList = !params.toString();
  usePageSeo(
    category
      ? {
          title:
            guide?.title ?? t('seo.categoryTitle', { category: category.name }),
          description:
            guide?.description ??
            t('seo.categoryDescription', {
              category: category.name.toLowerCase(),
            }),
          schema: [
            breadcrumbSchema([
              { name: t('storefront.shopBreadcrumbHome'), path: ROUTES.HOME },
              { name: t('storefront.navAllServices'), path: ROUTES.SHOP },
              { name: category.name, path: `/category/${category.slug}` },
            ]),
            ...(isWholeList && services.length > 0
              ? [
                  listSchema(
                    services.map(service => ({
                      name: service.title,
                      path: `/product/${service.slug}`,
                    })),
                  ),
                ]
              : []),
            ...(guide ? [faqSchema(guide.faqs)] : []),
          ],
        }
      : null,
  );

  const [filtersOpen, setFiltersOpen] = useState(false);

  const activeFilters = useMemo<ActiveFilterChip[]>(() => {
    const chips: ActiveFilterChip[] = [];
    if (search.trim()) {
      chips.push({
        key: 'q',
        label: `“${search.trim()}”`,
        onRemove: () => setSearch(''),
      });
    }
    if (eventType !== 'all') {
      const known = EVENT_TYPE_FILTERS.find(item => item.value === eventType);
      chips.push({
        key: 'event',
        label: known ? t(known.labelKey) : eventType,
        onRemove: () => setEventType('all'),
      });
    }
    if (minPrice > 0 || maxPrice < CATALOG_MAX_PRICE) {
      const label =
        minPrice > 0 && maxPrice < CATALOG_MAX_PRICE
          ? `${formatPrice(minPrice)} – ${formatPrice(maxPrice)}`
          : minPrice > 0
          ? `${formatPrice(minPrice)}+`
          : t('storefront.budgetUnder', { amount: formatPrice(maxPrice) });
      chips.push({
        key: 'budget',
        label,
        onRemove: () => setPriceRange(0, CATALOG_MAX_PRICE),
      });
    }
    selectedTags.forEach(tag => {
      chips.push({
        key: `tag:${tag}`,
        label: tag,
        onRemove: () => toggleTag(tag),
      });
    });
    return chips;
  }, [
    eventType,
    t,
    maxPrice,
    minPrice,
    search,
    selectedTags,
    setEventType,
    setPriceRange,
    setSearch,
    toggleTag,
  ]);

  // Remembered per filter combination, so a new search starts from the top again.
  const listKey = `${categorySlug ?? ''}?${params.toString()}`;
  const [shown, setShown] = useState({ key: listKey, count: PAGE_STEP });
  const visibleCount = shown.key === listKey ? shown.count : PAGE_STEP;

  return {
    services,
    visibleServices: services.slice(0, visibleCount),
    hasMore: services.length > visibleCount,
    showMore: () => setShown({ key: listKey, count: visibleCount + PAGE_STEP }),
    /** Nothing matched the whole search, so these are only the nearest. */
    isClosestMatch: fetched?.isClosestMatch === true && services.length > 0,
    shownIds: services.map(service => service.id),
    /** A short list leaves the page bare; suggestions fill it. */
    needsIdeas: !isLoading && services.length < FULL_PAGE,
    isError: isError && !fetched,
    retry: () => void refetch(),
    isLoading,
    isUpdating: isFetching && !isLoading,
    filtersOpen,
    openFilters: () => setFiltersOpen(true),
    closeFilters: () => setFiltersOpen(false),
    activeFilters,
    /** Only what sits behind the Filters button; the rest is visible on the page. */
    panelFilterCount:
      selectedTags.length +
      Number(minPrice > 0 || maxPrice < CATALOG_MAX_PRICE),
    sortOptions: SORT_OPTIONS.map(option => ({
      value: option.value,
      label: t(option.labelKey),
    })),
    eventTypeOptions: EVENT_TYPE_FILTERS.map(option => ({
      value: option.value,
      label: t(option.labelKey),
    })),
    search,
    eventType,
    minPrice,
    maxPrice,
    sort,
    selectedTags,
    category,
    setSearch,
    setEventType,
    setPriceRange,
    setSort,
    toggleTag,
    reset,
  };
}
