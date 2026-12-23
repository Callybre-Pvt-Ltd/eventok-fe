import { keepPreviousData, useQuery } from '@tanstack/react-query';
import { catalogService } from '@/services';
import { useBasket } from '@/hooks/storefront/use-basket';

export function useWishlistPage() {
  const { wishlist } = useBasket();

  const { data, isLoading, isError, refetch } = useQuery({
    queryKey: ['storefront', 'wishlist-services', wishlist],
    queryFn: () => catalogService.getManyBySlug(wishlist),
    enabled: wishlist.length > 0,
    placeholderData: keepPreviousData,
  });

  return {
    services: (data ?? []).filter(service => wishlist.includes(service.slug)),
    savedIds: wishlist,
    isLoading,
    isError: isError && !data,
    retry: () => void refetch(),
  };
}
