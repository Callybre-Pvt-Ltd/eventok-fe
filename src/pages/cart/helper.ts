import { keepPreviousData, useQuery } from '@tanstack/react-query';
import { useBookingGate } from '@/hooks/storefront/use-booking-gate';
import { useCartLines } from '@/hooks/storefront/use-cart-lines';
import { catalogService } from '@/services';
import { addonsSubtotal } from '@/utils/storefront/pricing';

const RECOMMENDATION_LIMIT = 8;

export function useCartPage() {
  const { lines, totals, basket, isLoading, isError, retry } = useCartLines();
  const goToCheckout = useBookingGate();
  const serviceIds = lines.map(line => line.service.id);

  const { data: recommendations } = useQuery({
    queryKey: ['storefront', 'cart-recommendations', serviceIds],
    queryFn: async () =>
      (
        await catalogService.getBatchRecommendations(
          serviceIds,
          RECOMMENDATION_LIMIT,
        )
      ).data ?? [],
    enabled: serviceIds.length > 0,
    placeholderData: keepPreviousData,
  });

  const shownRecommendations = (recommendations ?? []).filter(
    item => !basket.cart.some(line => line.serviceSlug === item.service.slug),
  );

  return {
    lines: lines.map(line => ({
      ...line,
      image: line.service.images[0],
      total: line.service.price + addonsSubtotal(line.addons),
    })),
    totals,
    isLoading,
    isError,
    retry,
    remove: basket.removeFromCart,
    checkout: () => goToCheckout(),
    recommendations: shownRecommendations,
    /** Nothing goes with an empty cart, so popular services are shown instead. */
    needsIdeas: !isLoading && lines.length === 0,
  };
}
