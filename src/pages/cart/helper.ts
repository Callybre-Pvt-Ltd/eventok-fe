import { useState } from 'react';
import { keepPreviousData, useQuery } from '@tanstack/react-query';
import { useCartLines } from '@/hooks/storefront/use-cart-lines';
import { catalogService } from '@/services';

export function useCartPage() {
  const { lines, totals, basket } = useCartLines();
  const [coupon, setCoupon] = useState('');
  const serviceIds = lines.map(line => line.service.id);
  const firstCategorySlug = lines[0]?.service.categorySlug;

  const { data: rawRecommendations } = useQuery({
    queryKey: ['storefront', 'cart-recommendations', serviceIds],
    queryFn: async () =>
      (
        await catalogService.getBatchRecommendations(
          serviceIds,
          8,
          firstCategorySlug,
        )
      ).data ?? [],
    enabled: serviceIds.length > 0,
    placeholderData: keepPreviousData,
  });

  const recommendations = (rawRecommendations ?? []).filter(
    rec => !basket.cart.some(line => line.serviceSlug === rec.service.slug),
  );

  return { lines, totals, basket, coupon, setCoupon, recommendations };
}
