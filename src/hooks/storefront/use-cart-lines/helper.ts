import { useEffect } from 'react';
import { keepPreviousData, useQuery } from '@tanstack/react-query';
import { catalogService } from '@/services';
import { useBasket } from '@/hooks/storefront/use-basket';
import type { CatalogService } from '@/types/catalog';
import { cartTotals } from '@/utils/storefront/pricing';

export function useCartLines() {
  const basket = useBasket();
  const slugs = basket.cart.map(line => line.serviceSlug);

  const {
    data,
    isLoading,
    isError,
    isSuccess,
    isFetching,
    isPlaceholderData,
    refetch,
  } = useQuery({
    queryKey: ['storefront', 'cart-services', slugs],
    queryFn: () => catalogService.getManyBySlug(slugs),
    enabled: slugs.length > 0,
    placeholderData: keepPreviousData,
  });

  const { dropUnavailable } = basket;
  // Only a fresh answer about this very cart can say that a service is gone.
  const gone =
    isSuccess && !isFetching && !isPlaceholderData
      ? slugs.filter(slug => !data.some(service => service.slug === slug))
      : [];
  const goneKey = gone.join();

  // A service its vendor took down would otherwise be counted but never shown.
  useEffect(() => {
    if (goneKey) dropUnavailable(goneKey.split(','));
  }, [goneKey, dropUnavailable]);

  const services: CatalogService[] = data ?? [];
  const lines = basket.cart
    .map(line => {
      const service = services.find(item => item.slug === line.serviceSlug);
      return service ? { ...line, service } : null;
    })
    .filter((line): line is NonNullable<typeof line> => Boolean(line));

  return {
    lines,
    totals: cartTotals(lines),
    basket,
    isLoading,
    isError: isError && !data,
    retry: () => void refetch(),
  };
}
