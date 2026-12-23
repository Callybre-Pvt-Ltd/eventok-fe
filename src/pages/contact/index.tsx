import { useTranslation } from 'react-i18next';
import { CommonQuestions } from '@/components/storefront/common-questions';
import { StoreLayout } from '@/components/storefront/store-layout';
import { ContactForm } from '@/components/landing/contact-form';
import { useContactPage } from './helper';
import { Columns, Content, Main, PageTitle, PageWrap } from './styled';

export default function ContactPage() {
  const { t } = useTranslation();
  useContactPage();
  return (
    <StoreLayout>
      <PageWrap>
        <Main>
          <Content>
            <PageTitle>{t('storefront.contactTitle')}</PageTitle>
            <Columns>
              <ContactForm />
              <CommonQuestions />
            </Columns>
          </Content>
        </Main>
      </PageWrap>
    </StoreLayout>
  );
}
