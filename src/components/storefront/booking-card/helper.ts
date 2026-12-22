import { useCallback, useMemo, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { ROUTES } from '@/constants/routes';
import { usePdpAddons } from '@/components/storefront/pdp-addons/helper';
import { useAuth } from '@/hooks/auth/use-auth';
import { useBasket } from '@/hooks/storefront/use-basket';
import { useBookingGate } from '@/hooks/storefront/use-booking-gate';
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
  onChangeAddons?: (next: CartAddonSelection[]) => void,
) {
  const navigate = useNavigate();
  const { isSignedIn } = useAuth();
  const goToCheckout = useBookingGate();
  const { cart, addToCart, setServiceAddons } = useBasket();
  const { addons: vendorAddons } = usePdpAddons(service.id);
  const [mode, setMode] = useState<PaymentMode>('booking');
  const [upsellDestination, setUpsellDestination] = useState<string | null>(
    null,
  );
  const [upsellRecsSnapshot, setUpsellRecsSnapshot] = useState<
    RecommendationItem[]
  >([]);
  const [upsellAddonsSnapshot, setUpsellAddonsSnapshot] = useState<
    typeof vendorAddons
  >([]);

  const addonsTotal = addonsSubtotal(selectedAddons);
  const totalPrice = service.price + addonsTotal;
  const bookingAdvance = Math.max(19, Math.round(totalPrice * 0.2));

  const unaddedRecommendations = useMemo(
    () =>
      recommendations.filter(
        rec => !cart.some(line => line.serviceSlug === rec.service.slug),
      ),
    [cart, recommendations],
  );

  const unselectedVendorAddons = useMemo(
    () =>
      vendorAddons.filter(
        addon => !selectedAddons.some(sel => sel.addonId === addon.id),
      ),
    [selectedAddons, vendorAddons],
  );

  const commitSelection = useCallback(() => {
    addToCart(service.slug, {
      addons: selectedAddons,
      customization,
    });
  }, [addToCart, customization, selectedAddons, service.slug]);

  const openUpsellOrNavigate = useCallback(
    (destination: string) => {
      commitSelection();
      if (
        unaddedRecommendations.length > 0 ||
        unselectedVendorAddons.length > 0
      ) {
        setUpsellRecsSnapshot(unaddedRecommendations.slice(0, 4));
        setUpsellAddonsSnapshot(unselectedVendorAddons.slice(0, 4));
        setUpsellDestination(destination);
        return;
      }
      navigate(destination);
    },
    [commitSelection, navigate, unaddedRecommendations, unselectedVendorAddons],
  );

  const book = useCallback(() => {
    if (isSignedIn) {
      openUpsellOrNavigate(ROUTES.CHECKOUT);
      return;
    }
    // The selection is saved in the cart first, so checkout has it after login.
    commitSelection();
    goToCheckout();
  }, [commitSelection, goToCheckout, isSignedIn, openUpsellOrNavigate]);

  const addOnly = useCallback(
    () => openUpsellOrNavigate(ROUTES.CART),
    [openUpsellOrNavigate],
  );

  const toggleUpsellAddon = useCallback(
    (addon: { id: string; name: string; price: string | number }) => {
      const exists = selectedAddons.some(a => a.addonId === addon.id);
      const next = exists
        ? selectedAddons.filter(a => a.addonId !== addon.id)
        : [
            ...selectedAddons,
            {
              addonId: addon.id,
              name: addon.name,
              unitPrice: Number(addon.price) || 0,
              quantity: 1,
            },
          ];
      onChangeAddons?.(next);
      setServiceAddons(service.slug, next);
    },
    [onChangeAddons, selectedAddons, service.slug, setServiceAddons],
  );

  const continueFromUpsell = useCallback(() => {
    const dest = upsellDestination ?? ROUTES.CART;
    setUpsellDestination(null);
    navigate(dest);
  }, [navigate, upsellDestination]);

  const cartItemCount = cart.reduce((sum, line) => sum + line.quantity, 0);

  return {
    mode,
    setMode,
    book,
    addOnly,
    upsellDestination,
    upsellRecs: upsellRecsSnapshot,
    upsellAddons: upsellAddonsSnapshot,
    toggleUpsellAddon,
    selectedAddons,
    cartItemCount,
    closeUpsell: () => setUpsellDestination(null),
    continueFromUpsell,
    price: formatPrice(totalPrice),
    basePrice: formatPrice(service.price),
    addonsTotal,
    addonsPrice: formatPrice(addonsTotal),
    bookingAmount: formatPrice(bookingAdvance),
  };
}
