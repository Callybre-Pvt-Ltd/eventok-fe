import { Tooltip } from 'antd';
import { Menu, Package, ShoppingBag, Store, User } from 'lucide-react';
import { useTranslation } from 'react-i18next';
import { ProfileMenu } from '@/components/auth/profile-menu';
import { BrandLogo } from '@/components/global/brand-logo';
import { CategoryNav } from '@/components/storefront/category-nav';
import { EventDate } from '@/components/storefront/event-date';
import { HeaderSearch } from '@/components/storefront/header-search';
import { MobileMenu } from '@/components/storefront/mobile-menu';
import { ROUTES } from '@/constants/routes';
import { useAuth } from '@/hooks/auth/use-auth';
import { useStoreHeader } from './helper';
import {
  ActionIcon,
  ActionLabel,
  ActionLink,
  Actions,
  Badge,
  DesktopOnly,
  HeaderRoot,
  LoginButton,
  LoginLabel,
  MainBar,
  MainBarOuter,
  MenuButton,
  MobileOnly,
  VendorButton,
} from './styled';

export function StoreHeader() {
  const { t } = useTranslation();
  const header = useStoreHeader();
  const { isSignedIn } = useAuth();

  return (
    <HeaderRoot>
      <MainBarOuter>
        <MainBar>
          <BrandLogo size={28} accentColor="#ea580c" to={ROUTES.HOME} />

          <HeaderSearch />

          <Actions>
            <DesktopOnly>
              {!header.isVendor ? (
                <Tooltip title={t('storefront.becomeVendor')}>
                  <VendorButton
                    type="button"
                    onClick={header.openVendorApplication}
                    onMouseEnter={header.preloadBecomeVendor}
                    onFocus={header.preloadBecomeVendor}
                    aria-label={t('storefront.becomeVendor')}
                  >
                    <Store size={19} aria-hidden="true" />
                  </VendorButton>
                </Tooltip>
              ) : null}
            </DesktopOnly>

            <EventDate />

            <DesktopOnly>
              <ActionLink to={header.bookingsPath}>
                <Package size={19} aria-hidden="true" />
                <ActionLabel>{t('storefront.myBookings')}</ActionLabel>
              </ActionLink>
            </DesktopOnly>

            <ActionLink to={ROUTES.CART} aria-label={t('storefront.cart')}>
              <ActionIcon>
                <ShoppingBag size={19} aria-hidden="true" />
                {header.cartCount > 0 && <Badge>{header.cartCount}</Badge>}
              </ActionIcon>
              <ActionLabel>{t('storefront.cart')}</ActionLabel>
            </ActionLink>

            <DesktopOnly>
              {isSignedIn ? (
                <ProfileMenu
                  tone="light"
                  onOpenBecomeVendor={header.openVendorApplication}
                  onPreloadBecomeVendor={header.preloadBecomeVendor}
                />
              ) : (
                <LoginButton to={header.loginPath}>
                  <User size={15} />
                  <LoginLabel>{t('storefront.login')}</LoginLabel>
                </LoginButton>
              )}
            </DesktopOnly>

            <MobileOnly>
              <MenuButton
                type="button"
                onClick={header.openMenu}
                aria-label={t('common.menu')}
              >
                <Menu size={20} />
              </MenuButton>
            </MobileOnly>
          </Actions>
        </MainBar>
      </MainBarOuter>
      <CategoryNav />
      <MobileMenu
        open={header.menuOpen}
        onClose={header.closeMenu}
        loginPath={header.loginPath}
        bookingsPath={header.bookingsPath}
        onOpenBecomeVendor={header.openVendorApplication}
      />
    </HeaderRoot>
  );
}
