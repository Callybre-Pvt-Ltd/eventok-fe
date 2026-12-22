import { useNavigate } from 'react-router-dom';
import { ENV } from '@/config/env';
import { ROUTES } from '@/constants/routes';
import { useBasket } from '@/hooks/storefront/use-basket';
import { useBookingGate } from '@/hooks/storefront/use-booking-gate';
import type {
  CartAddonSelection,
  CatalogService,
  ImageCustomizationSelection,
} from '@/types/catalog';
import {
  addonsSubtotal,
  bookingAmount,
  formatPrice,
} from '@/utils/storefront/pricing';

/** The price and the two ways to book, shared by the card and the phone's bottom bar. */
export function useServiceBooking(
  service: CatalogService | null,
  addons: CartAddonSelection[],
  customization?: ImageCustomizationSelection,
) {
  const navigate = useNavigate();
  const goToCheckout = useBookingGate();
  const { addToCart } = useBasket();

  const addonsTotal = addonsSubtotal(addons);
  const total = (service?.price ?? 0) + addonsTotal;

  const saveSelection = () => {
    if (service) addToCart(service.slug, { addons, customization });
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
    addToCart: () => {
      saveSelection();
      navigate(ROUTES.CART);
    },
  };
}

export type ServiceBooking = ReturnType<typeof useServiceBooking>;
