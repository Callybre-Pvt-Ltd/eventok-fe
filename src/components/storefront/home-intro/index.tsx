import { ArrowRight } from 'lucide-react';
import { useTranslation } from 'react-i18next';
import {
  Eyebrow,
  Section,
  SectionInner,
} from '@/components/storefront/shared/styled';
import { ROUTES } from '@/constants/routes';
import {
  Actions,
  Band,
  LeadColumn,
  PrimaryAction,
  SecondaryAction,
  Text,
  Title,
} from './styled';

/** Says in plain words what this site is for and gives clear next actions. */
export function HomeIntro() {
  const { t } = useTranslation();

  return (
    <Section>
      <SectionInner>
        <Band>
          <LeadColumn>
            <Eyebrow>{t('storefront.homeIntroEyebrow')}</Eyebrow>
            <Title>{t('storefront.homeIntroTitle')}</Title>
            <Text>{t('storefront.homeIntroText')}</Text>
          </LeadColumn>

          <Actions>
            <PrimaryAction to={ROUTES.ONE_CLICK_BOOKING}>
              {t('storefront.navOneClickBooking')}
              <ArrowRight size={16} aria-hidden="true" />
            </PrimaryAction>
            <SecondaryAction to={ROUTES.EVENT_ORGANISERS}>
              {t('storefront.homeIntroMore')}
            </SecondaryAction>
          </Actions>
        </Band>
      </SectionInner>
    </Section>
  );
}
