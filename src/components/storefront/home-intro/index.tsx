import { ArrowRight } from 'lucide-react';
import { useTranslation } from 'react-i18next';
import {
  Eyebrow,
  Section,
  SectionInner,
  TextLink,
} from '@/components/storefront/shared/styled';
import { ROUTES } from '@/constants/routes';
import { useHomeIntro } from './helper';
import {
  Actions,
  Band,
  CategoryLink,
  DirectoryHead,
  DirectoryPanel,
  DirectoryTitle,
  LeadColumn,
  Links,
  PrimaryAction,
  SecondaryAction,
  Text,
  Title,
} from './styled';

/** Says in plain words what this site is for, with a way into every category. */
export function HomeIntro() {
  const { t } = useTranslation();
  const categories = useHomeIntro();

  return (
    <Section>
      <SectionInner>
        <Band>
          <LeadColumn>
            <Eyebrow>{t('storefront.homeIntroEyebrow')}</Eyebrow>
            <Title>{t('storefront.homeIntroTitle')}</Title>
            <Text>{t('storefront.homeIntroText')}</Text>
            <Actions>
              <PrimaryAction to={ROUTES.ONE_CLICK_BOOKING}>
                {t('storefront.navOneClickBooking')}
                <ArrowRight size={16} aria-hidden="true" />
              </PrimaryAction>
              <SecondaryAction to={ROUTES.EVENT_ORGANISERS}>
                {t('storefront.homeIntroMore')}
              </SecondaryAction>
            </Actions>
          </LeadColumn>

          <DirectoryPanel aria-label={t('storefront.homeIntroDirectoryTitle')}>
            <DirectoryHead>
              <DirectoryTitle>
                {t('storefront.homeIntroDirectoryTitle')}
              </DirectoryTitle>
              <TextLink to={ROUTES.SHOP}>
                {t('storefront.viewAll')}
                <ArrowRight size={14} aria-hidden="true" />
              </TextLink>
            </DirectoryHead>
            <Links>
              {categories.map(category => (
                <li key={category.id}>
                  <CategoryLink to={`/category/${category.slug}`}>
                    {category.name}
                  </CategoryLink>
                </li>
              ))}
            </Links>
          </DirectoryPanel>
        </Band>
      </SectionInner>
    </Section>
  );
}
