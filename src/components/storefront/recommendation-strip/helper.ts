import { useBasket } from '@/hooks/storefront/use-basket';
import type { CatalogService } from '@/types/catalog';

export function useRecommendationStrip() {
  const { cart, addToCart, removeFromCart } = useBasket();
  const isAdded = (slug: string) =>
    cart.some(line => line.serviceSlug === slug);

  return {
    isAdded,
    toggle: ({ slug }: CatalogService) =>
      isAdded(slug) ? removeFromCart(slug) : addToCart(slug),
  };
}
