import type { ReactNode } from 'react';
import { Sparkles } from 'lucide-react';
import { StoreFooter } from '@/components/storefront/store-footer';
import { StoreHeader } from '@/components/storefront/store-header';
import { ROUTES } from '@/constants/routes';
import {
  FabCopy,
  FabEyebrow,
  FabIconBox,
  FabTitle,
  Main,
  Shell,
  VisualizeFab,
} from './styled';

export function StoreLayout({ children }: { children: ReactNode }) {
  return (
    <Shell>
      <StoreHeader />
      <Main id="main-content">{children}</Main>
      <StoreFooter />
      <VisualizeFab to={ROUTES.PACKAGE_BUILDER} aria-label="Visualize Event">
        <FabIconBox>
          <Sparkles size={15} />
        </FabIconBox>
        <FabCopy>
          <FabEyebrow>EventOK AI</FabEyebrow>
          <FabTitle>Visualize Event</FabTitle>
        </FabCopy>
      </VisualizeFab>
    </Shell>
  );
}
