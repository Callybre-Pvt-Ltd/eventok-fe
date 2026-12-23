import { keepPreviousData, useQuery } from '@tanstack/react-query';
import { useTranslation } from 'react-i18next';
import { useBookingGate } from '@/hooks/storefront/use-booking-gate';
import { useCartLines } from '@/hooks/storefront/use-cart-lines';
import { catalogService } from '@/services';
import { shortDate } from '@/utils/storefront/event-date';
import { addonsSubtotal } from '@/utils/storefront/pricing';

const RECOMMENDATION_LIMIT = 8;

export function useCartPage() {
  const { t } = useTranslation();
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
      details: [
        line.service.tags[0],
        line.service.whatsIncluded.length > 0 &&
          t('storefront.cartIncluded', {
            count: line.service.whatsIncluded.length,
          }),
      ]
        .filter(Boolean)
        .join(' · '),
      total: line.service.price + addonsSubtotal(line.addons),
    })),
    totals,
    eventDate: basket.eventDate && shortDate(basket.eventDate),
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
