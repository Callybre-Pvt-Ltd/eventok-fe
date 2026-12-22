import { CategoryTiles } from '@/components/storefront/category-tiles';
import { FeaturedShowcase } from '@/components/storefront/featured-showcase';
import { HeroCarousel } from '@/components/storefront/hero-carousel';
import { ServiceRail } from '@/components/storefront/service-rail';
import { StoreLayout } from '@/components/storefront/store-layout';
import { PageWrap } from './styled';

export default function HomePage() {
  return (
    <StoreLayout>
      <PageWrap>
        <HeroCarousel />

        <ServiceRail />

        <FeaturedShowcase />

        <CategoryTiles limit={12} />

        <div id="faq" />
      </PageWrap>
    </StoreLayout>
  );
}
