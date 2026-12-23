import { RecentlyViewed } from '@/components/storefront/recently-viewed';
import { RelatedCategories } from '@/components/storefront/related-categories';
import { SuggestedServices } from '@/components/storefront/suggested-services';
import { Wrap } from './styled';

interface ExploreMoreProps {
  /** Left out where the page itself already suggests services. */
  withServices: boolean;
}

/** Closes a page with somewhere to go next, so no page ends in empty space. */
export function ExploreMore({ withServices }: ExploreMoreProps) {
  return (
    <Wrap>
      {withServices && <SuggestedServices />}
      <RecentlyViewed />
      <RelatedCategories />
    </Wrap>
  );
}
