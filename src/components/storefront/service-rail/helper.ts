import { useMemo, useRef, useState } from 'react';
import { useQuery } from '@tanstack/react-query';
import { useTranslation } from 'react-i18next';
import { useAutoScroll } from '@/hooks/use-auto-scroll';
import { catalogService } from '@/services';

export function useServiceRail() {
  const { t } = useTranslation();
  const railRef = useRef<HTMLDivElement>(null);
  const [tab, setTab] = useState<string>('all');

  const { data: categories } = useQuery({
    queryKey: ['storefront', 'categories'],
    queryFn: async () => (await catalogService.getCategories()).data ?? [],
    staleTime: 60_000,
  });

  const { data, isLoading, isError, refetch } = useQuery({
    queryKey: ['storefront', 'services', tab],
    queryFn: async () => {
      const res = await catalogService.list(
        tab === 'all' ? { pageSize: 48 } : { categorySlug: tab, pageSize: 48 },
      );
      if (res.error) throw new Error(res.error);
      return res.data ?? [];
    },
    staleTime: 15_000,
  });

  const tabs = useMemo(() => {
    const base = [{ value: 'all', label: t('storefront.railAll') }];
    // Prioritize categories that currently have published vendor services.
    const sorted = [...(categories ?? [])].sort((a, b) => {
      const aHas = a.serviceCount > 0 ? 1 : 0;
      const bHas = b.serviceCount > 0 ? 1 : 0;
      if (aHas !== bHas) return bHas - aHas;
      return a.name.localeCompare(b.name);
    });
    const cats = sorted.slice(0, 6).map(c => ({
      value: c.slug,
      label: c.name,
    }));
    return [...base, ...cats];
  }, [categories, t]);

  const services = useMemo(() => data ?? [], [data]);
  const tabRef = useAutoScroll<HTMLDivElement>(tabs.length > 1);

  const scrollBy = (direction: 1 | -1) => {
    railRef.current?.scrollBy({
      left: direction * (railRef.current.clientWidth * 0.8),
      behavior: 'smooth',
    });
  };

  return {
    tabs,
    tab,
    setTab,
    services,
    isLoading,
    isError: isError && !data,
    retry: () => void refetch(),
    railRef,
    tabRef,
    scrollBy,
  };
}
