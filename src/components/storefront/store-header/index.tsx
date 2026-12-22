import { useNavigate } from 'react-router-dom';
import { Heart, Menu, Search, ShoppingBag, User } from 'lucide-react';
import { useTranslation } from 'react-i18next';
import { ProfileMenu } from '@/components/auth/profile-menu';
import { BrandLogo } from '@/components/global/brand-logo';
import { CategoryNav } from '@/components/storefront/category-nav';
import { MobileMenu } from '@/components/storefront/mobile-menu';
import { ROUTES } from '@/constants/routes';
import { useAuth } from '@/hooks/auth/use-auth';
import { useStoreHeader } from './helper';
import {
  Actions,
  Badge,
  DesktopOnly,
  HeaderRoot,
  IconLink,
  LoginButton,
  LoginLabel,
  MainBar,
  MainBarOuter,
  MenuButton,
  MobileOnly,
  SearchForm,
  SearchIcon,
  SearchInput,
  SearchSubmit,
  VendorButton,
} from './styled';

export function StoreHeader() {
  const { t } = useTranslation();
  const header = useStoreHeader();
  const navigate = useNavigate();
  const { session, isSignedIn } = useAuth();

  const isVendor =
    session?.user.role === 'vendor' || Boolean(session?.user.vendorId);
  const openVendorApplication = () => navigate(ROUTES.BECOME_VENDOR);

  return (
    <HeaderRoot>
      <MainBarOuter>
        <MainBar>
          <BrandLogo size={28} accentColor="#ea580c" to={ROUTES.HOME} />

          <SearchForm onSubmit={header.submit} role="search">
            <SearchIcon>
              <Search size={16} />
            </SearchIcon>
            <SearchInput
              value={header.term}
              onChange={event => header.setTerm(event.target.value)}
              placeholder={t('storefront.searchPlaceholder', {
                term: header.placeholder,
              })}
              aria-label={t('storefront.searchSubmit')}
            />
            <SearchSubmit
              type="submit"
              aria-label={t('storefront.searchSubmit')}
            >
              <Search size={16} />
            </SearchSubmit>
          </SearchForm>

          <Actions>
            <DesktopOnly>
              {!isVendor ? (
                <VendorButton type="button" onClick={openVendorApplication}>
                  {t('storefront.becomeVendor')}
                </VendorButton>
              ) : null}
              <IconLink
                to={ROUTES.WISHLIST}
                aria-label={t('storefront.wishlist')}
              >
                <Heart size={19} />
                {header.wishlistCount > 0 && (
                  <Badge>{header.wishlistCount}</Badge>
                )}
              </IconLink>
            </DesktopOnly>

            <IconLink to={ROUTES.CART} aria-label={t('storefront.cart')}>
              <ShoppingBag size={19} />
              {header.cartCount > 0 && <Badge>{header.cartCount}</Badge>}
            </IconLink>

            <DesktopOnly>
              {isSignedIn ? (
                <ProfileMenu
                  tone="light"
                  onOpenBecomeVendor={openVendorApplication}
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
        wishlistCount={header.wishlistCount}
        loginPath={header.loginPath}
        onOpenBecomeVendor={openVendorApplication}
      />
    </HeaderRoot>
  );
}
