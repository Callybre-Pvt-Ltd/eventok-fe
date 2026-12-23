import { useNavigate } from 'react-router-dom';
import { ENV } from '@/config/env';
import { ROUTES } from '@/constants/routes';
import { useBasket } from '@/hooks/storefront/use-basket';
import { useBookingGate } from '@/hooks/storefront/use-booking-gate';
import type { CartAddonSelection, CatalogService } from '@/types/catalog';
import {
  addonsSubtotal,
  bookingAmount,
  formatPrice,
} from '@/utils/storefront/pricing';

/** The price and the two ways to book, shared by the card and the phone's bottom bar. */
export function useServiceBooking(
  service: CatalogService | null,
  addons: CartAddonSelection[],
) {
  const navigate = useNavigate();
  const goToCheckout = useBookingGate();
  const { cart, addToCart } = useBasket();
  const isInCart = cart.some(line => line.serviceSlug === service?.slug);

  const addonsTotal = addonsSubtotal(addons);
  const total = (service?.price ?? 0) + addonsTotal;

  const saveSelection = () => {
    if (service) addToCart(service.slug, { addons });
  };

  return {
    total: formatPrice(total),
    bookingAmount: ENV.paymentsEnabled
      ? formatPrice(bookingAmount(total))
      : null,
    book: () => {
      saveSelection();
      goToCheckout();
    },
    isInCart,
    /** Adds and stays here; once added, the same button leads to the cart. */
    addToCart: () => {
      if (isInCart) navigate(ROUTES.CART);
      else saveSelection();
    },
  };
}

export type ServiceBooking = ReturnType<typeof useServiceBooking>;
