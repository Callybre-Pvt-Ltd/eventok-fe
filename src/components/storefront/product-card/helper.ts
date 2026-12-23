import { useCallback } from 'react';
import { useBasket } from '@/hooks/storefront/use-basket';
import { useBookingGate } from '@/hooks/storefront/use-booking-gate';
import type { CatalogService } from '@/types/catalog';
import {
  discountPercent,
  formatPrice,
  savedAmount,
} from '@/utils/storefront/pricing';

export function useProductCard(service: CatalogService) {
  const { cart, addToCart, removeFromCart } = useBasket();
  const goToCheckout = useBookingGate();

  const book = useCallback(() => {
    addToCart(service.slug);
    goToCheckout();
  }, [addToCart, goToCheckout, service.slug]);

  const isAdded = cart.some(line => line.serviceSlug === service.slug);

  return {
    to: `/product/${service.slug}`,
    price: formatPrice(service.price),
    original: formatPrice(service.originalPrice),
    saved: formatPrice(savedAmount(service)),
    discount: discountPercent(service),
    isAdded,
    toggleAdded: () =>
      isAdded ? removeFromCart(service.slug) : addToCart(service.slug),
    book,
  };
}
