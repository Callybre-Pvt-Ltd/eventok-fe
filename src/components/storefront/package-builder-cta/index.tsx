import { useTranslation } from 'react-i18next';
import { ROUTES } from '@/constants/routes';
import { PrimaryLink, Section, Text, Title } from './styled';

export function PackageBuilderCta() {
  const { t } = useTranslation();

  return (
    <Section>
      <div>
        <Title>{t('storefront.ocCtaTitle')}</Title>
        <Text>{t('planner.lead')}</Text>
      </div>
      <PrimaryLink to={ROUTES.ONE_CLICK_BOOKING}>
        {t('planner.title')}
      </PrimaryLink>
    </Section>
  );
}
