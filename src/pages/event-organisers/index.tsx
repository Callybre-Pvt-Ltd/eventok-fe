import { StoreLayout } from '@/components/storefront/store-layout';
import { BookingSteps } from '@/components/storefront/booking-steps';
import { CategoryTiles } from '@/components/storefront/category-tiles';
import { GuideArticle } from '@/components/storefront/guide-article';
import { SuggestedServices } from '@/components/storefront/suggested-services';
import { ROUTES } from '@/constants/routes';
import { useEventOrganisersPage } from './helper';
import { Actions, Page, Primary, Secondary, Title } from './styled';

export default function EventOrganisersPage() {
  const { t, title } = useEventOrganisersPage();

  return (
    <StoreLayout explore="none">
      <Page>
        <GuideArticle name="organisers">
          <Title>{title}</Title>
        </GuideArticle>
        <Actions>
          <Primary to={ROUTES.ONE_CLICK_BOOKING}>
            {t('storefront.planCardCta')}
          </Primary>
          <Secondary to={ROUTES.SHOP}>
            {t('storefront.navAllServices')}
          </Secondary>
        </Actions>
        <SuggestedServices />
        <BookingSteps />
      </Page>
      <CategoryTiles />
    </StoreLayout>
  );
}
