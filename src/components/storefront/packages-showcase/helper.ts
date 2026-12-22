import { useMemo, useState } from 'react';
import { useQuery } from '@tanstack/react-query';
import { useTranslation } from 'react-i18next';
import { catalogService } from '@/services';

type PackageSort = 'recommended' | 'price_asc' | 'price_desc' | 'savings';

const BUDGET_LIMITS = [
  { id: 'all', labelKey: 'storefront.budgetAny', max: Infinity },
  { id: '25k', labelKey: 'storefront.budgetUnder25k', max: 25_000 },
  { id: '50k', labelKey: 'storefront.budgetUnder50k', max: 50_000 },
  { id: '1l', labelKey: 'storefront.budgetUnder1l', max: 100_000 },
];

const SORTS: { value: PackageSort; labelKey: string }[] = [
  { value: 'recommended', labelKey: 'storefront.sortRecommended' },
  { value: 'price_asc', labelKey: 'storefront.sortPriceAsc' },
  { value: 'price_desc', labelKey: 'storefront.sortPriceDesc' },
  { value: 'savings', labelKey: 'storefront.sortSavings' },
];

/** Enough to tell packages apart; the package page lists everything. */
const SHOWN_SERVICES = 4;

export function usePackagesShowcase() {
  const { t } = useTranslation();
  const [query, setQuery] = useState('');
  const [provider, setProvider] = useState('all');
  const [budgetId, setBudgetId] = useState('all');
  const [sort, setSort] = useState<PackageSort>('recommended');

  const { data, isLoading, isError, refetch } = useQuery({
    queryKey: ['storefront', 'packages'],
    queryFn: async () => {
      const res = await catalogService.getPackages();
      if (res.error) throw new Error(res.error);
      return res.data ?? [];
    },
  });

  const allPackages = useMemo(() => data ?? [], [data]);

  const providers = useMemo(() => {
    const names = new Set(
      allPackages.map(pkg => pkg.vendorName.trim()).filter(Boolean),
    );
    return Array.from(names).sort((a, b) => a.localeCompare(b));
  }, [allPackages]);

  const filteredPackages = useMemo(() => {
    const term = query.trim().toLowerCase();
    const maxBudget =
      BUDGET_LIMITS.find(limit => limit.id === budgetId)?.max ?? Infinity;

    const list = allPackages.filter(pkg => {
      if (provider !== 'all' && pkg.vendorName.trim() !== provider) {
        return false;
      }
      if (pkg.startingPrice > maxBudget) return false;
      if (!term) return true;
      return (
        pkg.name.toLowerCase().includes(term) ||
        pkg.description.toLowerCase().includes(term) ||
        pkg.vendorName.toLowerCase().includes(term)
      );
    });

    if (sort === 'price_asc') {
      return [...list].sort((a, b) => a.startingPrice - b.startingPrice);
    }
    if (sort === 'price_desc') {
      return [...list].sort((a, b) => b.startingPrice - a.startingPrice);
    }
    if (sort === 'savings') {
      return [...list].sort((a, b) => b.savings - a.savings);
    }
    return list;
  }, [allPackages, budgetId, provider, query, sort]);

  const reset = () => {
    setQuery('');
    setProvider('all');
    setBudgetId('all');
    setSort('recommended');
  };

  return {
    isLoading,
    isError: isError && !data,
    isEmpty: allPackages.length === 0,
    retry: () => void refetch(),
    packages: filteredPackages.map(pkg => ({
      ...pkg,
      shownTitles: pkg.serviceTitles.slice(0, SHOWN_SERVICES),
      hiddenCount: Math.max(0, pkg.serviceTitles.length - SHOWN_SERVICES),
    })),
    query,
    setQuery,
    provider,
    setProvider,
    providerOptions: [
      { value: 'all', label: t('storefront.packagesAnyVendor') },
      ...providers.map(name => ({ value: name, label: name })),
    ],
    budgetId,
    setBudgetId,
    budgetOptions: BUDGET_LIMITS.map(limit => ({
      value: limit.id,
      label: t(limit.labelKey),
    })),
    sort,
    setSort,
    sortOptions: SORTS.map(option => ({
      value: option.value,
      label: t(option.labelKey),
    })),
    reset,
  };
}
