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
  const { cart, addToCart, toggleWishlist, isWishlisted } = useBasket();
  const goToCheckout = useBookingGate();

  const book = useCallback(() => {
    // Adding again would raise the quantity of a service already in the cart.
    if (!cart.some(line => line.serviceSlug === service.slug)) {
      addToCart(service.slug);
    }
    goToCheckout();
  }, [addToCart, cart, goToCheckout, service.slug]);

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
