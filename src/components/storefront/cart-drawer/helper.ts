import { useBookingGate } from '@/hooks/storefront/use-booking-gate';
import { useCartLines } from '@/hooks/storefront/use-cart-lines';
import { breakpoints } from '@/theme';
import { addonsSubtotal, formatPrice } from '@/utils/storefront/pricing';

export function useCartDrawer(onClose: () => void) {
  const { lines, totals, basket, isLoading, isError, retry } = useCartLines();
  const goToCheckout = useBookingGate();
  const isPhone = window.innerWidth < breakpoints.md;

  return {
    placement: isPhone ? ('bottom' as const) : ('right' as const),
    size: isPhone ? '75dvh' : 420,
    count: basket.cartCount,
    lines: lines.map(line => ({
      ...line,
      extras: line.addons?.length ?? 0,
      price: formatPrice(line.service.price + addonsSubtotal(line.addons)),
    })),
    total: lines.length > 0 ? formatPrice(totals.subtotal) : null,
    isLoading,
    isError,
    retry,
    remove: basket.removeFromCart,
    checkout: () => {
      onClose();
      goToCheckout();
    },
  };
}
