import { useMemo, useState } from 'react';
import { useQuery } from '@tanstack/react-query';
import { matchesCustomizeTrack } from '@/constants/one-click-booking';
import { bookingService, catalogService } from '@/services';
import { budgetLimit } from '@/utils/one-click-booking/plan';

/** The packages and services on offer, with the filters above each list. */
export function usePlanCatalog(initialTrack: string) {
  const [tier, setTier] = useState('all');
  const [packageBudget, setPackageBudget] = useState('all');
  const [track, setTrack] = useState(initialTrack);
  const [search, setSearch] = useState('');
  const [serviceBudget, setServiceBudget] = useState('all');

  const packagesQuery = useQuery({
    queryKey: ['one-click', 'smart-packages'],
    queryFn: async () => {
      const res = await bookingService.getSmartPackages();
      if (res.error) throw new Error(res.error);
      return res.data ?? [];
    },
  });

  const servicesQuery = useQuery({
    queryKey: ['one-click', 'catalog-services'],
    queryFn: async () => {
      const res = await catalogService.list();
      if (res.error) throw new Error(res.error);
      return res.data ?? [];
    },
  });

  const allServices = useMemo(
    () => servicesQuery.data ?? [],
    [servicesQuery.data],
  );

  const packages = useMemo(() => {
    const max = budgetLimit(packageBudget);
    return (packagesQuery.data ?? []).filter(
      pkg =>
        (tier === 'all' || pkg.tier === tier) &&
        (max === null || (Number(pkg.estimated_total) || 0) <= max),
    );
  }, [packageBudget, packagesQuery.data, tier]);

  const services = useMemo(() => {
    const term = search.trim().toLowerCase();
    const max = budgetLimit(serviceBudget);
    return allServices.filter(
      service =>
        matchesCustomizeTrack(service, track) &&
        (max === null || service.price <= max) &&
        (!term ||
          [service.title, service.description, ...service.tags].some(text =>
            text.toLowerCase().includes(term),
          )),
    );
  }, [allServices, search, serviceBudget, track]);

  return {
    allServices,
    packages: {
      items: packages,
      isLoading: packagesQuery.isLoading,
      isError: packagesQuery.isError,
      retry: () => void packagesQuery.refetch(),
      tier,
      setTier,
      budget: packageBudget,
      setBudget: setPackageBudget,
    },
    services: {
      items: services,
      isLoading: servicesQuery.isLoading,
      isError: servicesQuery.isError,
      retry: () => void servicesQuery.refetch(),
      track,
      setTrack,
      search,
      setSearch,
      budget: serviceBudget,
      setBudget: setServiceBudget,
    },
  };
}
