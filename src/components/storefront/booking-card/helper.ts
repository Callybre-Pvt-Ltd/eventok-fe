import { useCallback, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { ROUTES } from '@/constants/routes';
import { useBasket } from '@/hooks/storefront/use-basket';
import type {
  CartAddonSelection,
  CatalogService,
  ImageCustomizationSelection,
  RecommendationItem,
} from '@/types/catalog';
import { addonsSubtotal, formatPrice } from '@/utils/storefront/pricing';

export type PaymentMode = 'booking' | 'full';

export function useBookingCard(
  service: CatalogService,
  selectedAddons: CartAddonSelection[] = [],
  customization?: ImageCustomizationSelection,
  recommendations: RecommendationItem[] = [],
) {
  const navigate = useNavigate();
  const { cart, addToCart } = useBasket();
  const [mode, setMode] = useState<PaymentMode>('booking');
  const [upsellDestination, setUpsellDestination] = useState<string | null>(
    null,
  );

  const addonsTotal = addonsSubtotal(selectedAddons);
  const totalPrice = service.price + addonsTotal;
  const bookingAdvance = Math.max(19, Math.round(totalPrice * 0.2));

  const unaddedRecommendations = recommendations.filter(
    rec => !cart.some(line => line.serviceSlug === rec.service.slug),
  );

  const commitSelection = useCallback(() => {
    addToCart(service.slug, {
      addons: selectedAddons,
      customization,
    });
  }, [addToCart, customization, selectedAddons, service.slug]);

  const book = useCallback(() => {
    commitSelection();
    if (unaddedRecommendations.length > 0) {
      setUpsellDestination(ROUTES.CHECKOUT);
      return;
    }
    navigate(ROUTES.CHECKOUT);
  }, [commitSelection, navigate, unaddedRecommendations.length]);

  const addOnly = useCallback(() => {
    commitSelection();
    if (unaddedRecommendations.length > 0) {
      setUpsellDestination(ROUTES.CART);
      return;
    }
    navigate(ROUTES.CART);
  }, [commitSelection, navigate, unaddedRecommendations.length]);

  const continueFromUpsell = useCallback(() => {
    const dest = upsellDestination ?? ROUTES.CART;
    setUpsellDestination(null);
    navigate(dest);
  }, [navigate, upsellDestination]);

  return {
    mode,
    setMode,
    book,
    addOnly,
    upsellDestination,
    closeUpsell: () => setUpsellDestination(null),
    continueFromUpsell,
    price: formatPrice(totalPrice),
    basePrice: formatPrice(service.price),
    addonsTotal,
    addonsPrice: formatPrice(addonsTotal),
    bookingAmount: formatPrice(bookingAdvance),
  };
}
