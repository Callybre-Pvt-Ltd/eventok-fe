import type { ReactNode } from 'react';
import { CartDock } from '@/components/storefront/cart-dock';
import { ExploreMore } from '@/components/storefront/explore-more';
import { StoreFooter } from '@/components/storefront/store-footer';
import { StoreHeader } from '@/components/storefront/store-header';
import { Main, Shell } from './styled';

interface StoreLayoutProps {
  children: ReactNode;
  /** The page keeps a bar at the bottom of small screens; the cart button sits above it. */
  hasBottomBar?: boolean;
  /** What follows the page: services and categories, categories only, or nothing. */
  explore?: 'services' | 'categories' | 'none';
}

export function StoreLayout({
  children,
  hasBottomBar = false,
  explore = 'services',
}: StoreLayoutProps) {
  return (
    <Shell $hasBottomBar={hasBottomBar}>
      <StoreHeader />
      <Main id="main-content">
        {children}
        {explore !== 'none' && (
          <ExploreMore withServices={explore === 'services'} />
        )}
      </Main>
      <StoreFooter />
      <CartDock />
    </Shell>
  );
}
