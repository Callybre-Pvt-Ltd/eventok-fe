import { useCallback, useState } from 'react';
import { useLocation } from 'react-router-dom';
import { ROUTES } from '@/constants/routes';
import { useBasket } from '@/hooks/storefront/use-basket';
import { withNextPath } from '@/utils/auth/auth-return';

export function useStoreHeader() {
  const { pathname, search } = useLocation();
  const { cartCount, wishlist } = useBasket();
  const [menuOpen, setMenuOpen] = useState(false);

  const openMenu = useCallback(() => setMenuOpen(true), []);
  const closeMenu = useCallback(() => setMenuOpen(false), []);

  return {
    // Signing in from any page returns to that page.
    loginPath: withNextPath(ROUTES.LOGIN, `${pathname}${search}`),
    menuOpen,
    openMenu,
    closeMenu,
    cartCount,
    wishlistCount: wishlist.length,
  };
}
