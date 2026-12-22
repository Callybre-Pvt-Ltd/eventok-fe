import { StoreLayout } from '@/components/storefront/store-layout';
import { ROUTES } from '@/constants/routes';
import { useFaqPage } from './helper';
import { ContactLink, Intro, Item, List, Page, Title } from './styled';

export default function FaqPage() {
  const { t, questions } = useFaqPage();

  return (
    <StoreLayout>
      <Page>
        <div>
          <Title>{t('marketplace.faqTitle')}</Title>
          <Intro>{t('marketplace.faqIntro')}</Intro>
        </div>
        <List>
          {questions.map(({ key, question, answer }) => (
            <Item key={key}>
              <h2>{question}</h2>
              <p>{answer}</p>
            </Item>
          ))}
        </List>
        <ContactLink to={ROUTES.CONTACT}>{t('storefront.contact')}</ContactLink>
      </Page>
    </StoreLayout>
  );
}
