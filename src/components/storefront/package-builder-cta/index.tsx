import { useTranslation } from 'react-i18next';
import { ROUTES } from '@/constants/routes';
import { PrimaryLink, Section, Text, Title } from './styled';

export function PackageBuilderCta() {
  const { t } = useTranslation();

  return (
    <Section>
      <div>
        <Title>{t('storefront.ocCtaTitle')}</Title>
        <Text>{t('storefront.ocCtaText')}</Text>
      </div>
      <PrimaryLink to={ROUTES.PACKAGE_BUILDER}>
        {t('planner.modeServices')}
      </PrimaryLink>
    </Section>
  );
}
