import { useTranslation } from 'react-i18next';
import {
  Section,
  SectionInner,
  TextLink,
} from '@/components/storefront/shared/styled';
import { ROUTES } from '@/constants/routes';
import { useHomeIntro } from './helper';
import { CategoryLink, Links, Text, Title } from './styled';

/** Says in plain words what this site is for, with a way into every category. */
export function HomeIntro() {
  const { t } = useTranslation();
  const categories = useHomeIntro();

  return (
    <Section>
      <SectionInner>
        <Title>{t('storefront.homeIntroTitle')}</Title>
        <Text>{t('storefront.homeIntroText')}</Text>
        <Links>
          {categories.map(category => (
            <li key={category.id}>
              <CategoryLink to={`/category/${category.slug}`}>
                {category.name}
              </CategoryLink>
            </li>
          ))}
        </Links>
        <TextLink to={ROUTES.EVENT_ORGANISERS}>
          {t('storefront.homeIntroMore')}
        </TextLink>
      </SectionInner>
    </Section>
  );
}
