import { useMemo, useState } from 'react';
import { useQuery } from '@tanstack/react-query';
import { EVENT_CATALOG_TYPE } from '@/constants/event-types';
import {
  matchesCustomizeTrack,
  resolveServiceTrackId,
  WEDDING_CUSTOMIZE_TRACKS,
} from '@/constants/one-click-booking';
import { bookingService, catalogService } from '@/services';
import type { OneClickEventDetails } from '@/types/one-click-booking';
import { packageSuitsEvent } from '@/utils/one-click-booking/event-details';
import { budgetLimit } from '@/utils/one-click-booking/plan';

const TRACKS = WEDDING_CUSTOMIZE_TRACKS.filter(track => track.id !== 'all');

/** The packages and services on offer for this event, with the filters above the list. */
export function usePlanCatalog(
  { eventType, budget }: OneClickEventDetails,
  initialTrack: string,
) {
  const [track, setTrack] = useState(initialTrack);
  const [search, setSearch] = useState('');
  const [priceRange, setPriceRange] = useState('all');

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

  // Packages within the budget come first. The others stay visible, they may still be worth it.
  const packages = useMemo(
    () =>
      (packagesQuery.data ?? [])
        .filter(pkg => packageSuitsEvent(pkg, eventType))
        .map(pkg => ({
          pkg,
          inBudget: budget ? Number(pkg.estimated_total) <= budget : null,
        }))
        .sort((a, b) => Number(b.inBudget) - Number(a.inBudget)),
    [budget, eventType, packagesQuery.data],
  );

  const groups = useMemo(() => {
    const term = search.trim().toLowerCase();
    const max = budgetLimit(priceRange);
    const suits = EVENT_CATALOG_TYPE[eventType];
    const matching = allServices
      .filter(
        service =>
          matchesCustomizeTrack(service, track) &&
          (max === null || service.price <= max) &&
          (!term ||
            [service.title, service.description, ...service.tags].some(text =>
              text.toLowerCase().includes(term),
            )),
      )
      .sort(
        (a, b) => Number(b.eventType === suits) - Number(a.eventType === suits),
      );
    return TRACKS.map(item => ({
      ...item,
      // With one kind chosen, everything that fits it belongs under its heading.
      services: matching.filter(service =>
        track === 'all'
          ? resolveServiceTrackId(service) === item.id
          : track === item.id,
      ),
    })).filter(group => group.services.length > 0);
  }, [allServices, eventType, priceRange, search, track]);

  // Only kinds of service that someone actually offers.
  const tracks = useMemo(
    () =>
      TRACKS.map(item => ({
        ...item,
        count: allServices.filter(service =>
          matchesCustomizeTrack(service, item.id),
        ).length,
      })).filter(item => item.count > 0),
    [allServices],
  );

  return {
    allServices,
    packages: {
      items: packages,
      isLoading: packagesQuery.isLoading,
      isError: packagesQuery.isError,
      retry: () => void packagesQuery.refetch(),
    },
    services: {
      groups,
      tracks,
      isLoading: servicesQuery.isLoading,
      isError: servicesQuery.isError,
      retry: () => void servicesQuery.refetch(),
      track,
      setTrack,
      search,
      setSearch,
      priceRange,
      setPriceRange,
      clearFilters: () => {
        setTrack('all');
        setSearch('');
        setPriceRange('all');
      },
    },
  };
}
