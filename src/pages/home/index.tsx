import { CategoryTiles } from '@/components/storefront/category-tiles';
import { FeaturedShowcase } from '@/components/storefront/featured-showcase';
import { HeroCarousel } from '@/components/storefront/hero-carousel';
import { ReferEarn } from '@/components/storefront/refer-earn';
import { ServiceRail } from '@/components/storefront/service-rail';
import { StoreLayout } from '@/components/storefront/store-layout';
import { VenuesSection } from '@/components/storefront/venues-section';
import { useHomePage } from './helper';
import { PageWrap } from './styled';

export default function HomePage() {
  useHomePage();

  return (
    <StoreLayout>
      <PageWrap>
        {/* 1. Bento Hero + Wedding Season & Quick Event Cards */}
        <HeroCarousel />

        {/* 2. Tabbed Service Rail */}
        <ServiceRail />

        {/* 3. Dark Venues & Cafes Accent Banner */}
        <VenuesSection />

        {/* 4. Wedding Services 4x2 Mini Grid + 2x2 Editorial Collage */}
        <FeaturedShowcase />

        {/* 5. Category Builder Directory */}
        <CategoryTiles limit={15} tint={false} />

        {/* 6. Pastel Refer & Earn Card */}
        <ReferEarn />

        <div id="faq" />
      </PageWrap>
    </StoreLayout>
  );
}
