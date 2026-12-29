import { useCallback, useState } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { ROUTES } from '@/constants/routes';
import { useAuth } from '@/hooks/auth/use-auth';
import { useBasket } from '@/hooks/storefront/use-basket';
import { preloadBecomeVendorPage } from '@/routes/entry-pages';
import { withNextPath } from '@/utils/auth/auth-return';

export function useStoreHeader() {
  const { pathname, search } = useLocation();
  const navigate = useNavigate();
  const { cartCount } = useBasket();
  const { session, isSignedIn } = useAuth();
  const [menuOpen, setMenuOpen] = useState(false);

  const openMenu = useCallback(() => setMenuOpen(true), []);
  const closeMenu = useCallback(() => setMenuOpen(false), []);
  const isVendor =
    session?.user.role === 'vendor' || Boolean(session?.user.vendorId);
  const openVendorApplication = useCallback(() => {
    navigate(ROUTES.BECOME_VENDOR);
  }, [navigate]);

  return {
    // Signing in from any page returns to that page.
    loginPath: withNextPath(ROUTES.LOGIN, `${pathname}${search}`),
    bookingsPath: isSignedIn
      ? ROUTES.CUSTOMER_BOOKINGS
      : withNextPath(ROUTES.LOGIN, ROUTES.CUSTOMER_BOOKINGS),
    menuOpen,
    openMenu,
    closeMenu,
    cartCount,
    isVendor,
    openVendorApplication,
    preloadBecomeVendor: preloadBecomeVendorPage,
  };
}
