import type { ReactNode } from 'react';
import { CartDock } from '@/components/storefront/cart-dock';
import { StoreFooter } from '@/components/storefront/store-footer';
import { StoreHeader } from '@/components/storefront/store-header';
import { Main, Shell } from './styled';

interface StoreLayoutProps {
  children: ReactNode;
  /** The page keeps a bar at the bottom of small screens; the cart button sits above it. */
  hasBottomBar?: boolean;
}

export function StoreLayout({
  children,
  hasBottomBar = false,
}: StoreLayoutProps) {
  return (
    <Shell $hasBottomBar={hasBottomBar}>
      <StoreHeader />
      <Main id="main-content">{children}</Main>
      <StoreFooter />
      <CartDock />
    </Shell>
  );
}
