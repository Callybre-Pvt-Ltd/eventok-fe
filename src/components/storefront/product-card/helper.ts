import { useCallback, type MouseEvent } from 'react';
import { useBasket } from '@/hooks/storefront/use-basket';
import { useBookingGate } from '@/hooks/storefront/use-booking-gate';
import type { CatalogService } from '@/types/catalog';
import {
  discountPercent,
  formatPrice,
  savedAmount,
} from '@/utils/storefront/pricing';

export function useProductCard(service: CatalogService) {
  const { addToCart, toggleWishlist, isWishlisted } = useBasket();
  const goToCheckout = useBookingGate();

  const book = useCallback(() => {
    addToCart(service.slug);
    goToCheckout();
  }, [addToCart, goToCheckout, service.slug]);

  return {
    to: `/product/${service.slug}`,
    price: formatPrice(service.price),
    original: formatPrice(service.originalPrice),
    saved: formatPrice(savedAmount(service)),
    discount: discountPercent(service),
    wishlisted: isWishlisted(service.slug),
    toggleWish: (event: MouseEvent) => {
      // The heart sits inside the card's link.
      event.preventDefault();
      toggleWishlist(service.slug);
    },
    book,
  };
}
