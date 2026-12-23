import { BookingSteps } from '@/components/storefront/booking-steps';
import { CommonQuestions } from '@/components/storefront/common-questions';
import { StoreLayout } from '@/components/storefront/store-layout';
import { ROUTES } from '@/constants/routes';
import { useFaqPage } from './helper';
import { ContactLink, Intro, Layout, Page, Side, Title } from './styled';

export default function FaqPage() {
  const { t } = useFaqPage();

  return (
    <StoreLayout>
      <Page>
        <div>
          <Title>{t('marketplace.faqTitle')}</Title>
          <Intro>{t('marketplace.faqIntro')}</Intro>
        </div>
        <Layout>
          <CommonQuestions />
          <Side>
            <BookingSteps />
            <ContactLink to={ROUTES.CONTACT}>
              {t('storefront.contact')}
            </ContactLink>
          </Side>
        </Layout>
      </Page>
    </StoreLayout>
  );
}
