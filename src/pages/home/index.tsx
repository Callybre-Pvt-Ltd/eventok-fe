import { CategoryTiles } from '@/components/storefront/category-tiles';
import { FeaturedShowcase } from '@/components/storefront/featured-showcase';
import { HeroCarousel } from '@/components/storefront/hero-carousel';
import { HomeIntro } from '@/components/storefront/home-intro';
import { RecentlyViewed } from '@/components/storefront/recently-viewed';
import { ServiceRail } from '@/components/storefront/service-rail';
import { StoreLayout } from '@/components/storefront/store-layout';
import { SuggestedServices } from '@/components/storefront/suggested-services';
import { HomeSuggestions, PageWrap } from './styled';

export default function HomePage() {
  return (
    <StoreLayout explore="none">
      <PageWrap>
        <HeroCarousel />

        <ServiceRail />

        <HomeSuggestions>
          <SuggestedServices personalOnly />
          <RecentlyViewed />
        </HomeSuggestions>

        <FeaturedShowcase />

        <CategoryTiles limit={10} />

        <HomeIntro />
      </PageWrap>
    </StoreLayout>
  );
}
