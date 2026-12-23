import { StoreLayout } from '@/components/storefront/store-layout';
import { ROUTES } from '@/constants/routes';
import { photography } from '@/design-system/tokens/photography';
import { photoProps } from '@/utils/images';
import { useAboutPage } from './helper';
import {
  Card,
  CardGrid,
  CtaBand,
  CtaLink,
  CtaLinks,
  CtaSecondary,
  Heading,
  Intro,
  IntroPhoto,
  IntroText,
  Page,
  Section,
  StepNumber,
  Title,
} from './styled';

export default function AboutPage() {
  const { t, steps, promises } = useAboutPage();

  return (
    <StoreLayout>
      <Page>
        <Intro>
          <div>
            <Title>{t('marketplace.aboutTitle')}</Title>
            <IntroText>{t('marketplace.aboutIntro')}</IntroText>
            <IntroText>{t('marketplace.aboutIntroVendors')}</IntroText>
          </div>
          <IntroPhoto {...photoProps(photography.weddings[0], 'half')} alt="" />
        </Intro>

        <Section>
          <Heading>{t('marketplace.aboutHowItWorks')}</Heading>
          <CardGrid $columns={4} as="ol">
            {steps.map((step, index) => (
              <Card key={step.key} as="li">
                <StepNumber>{index + 1}</StepNumber>
                <h3>{step.title}</h3>
                <p>{step.text}</p>
              </Card>
            ))}
          </CardGrid>
        </Section>

        <Section>
          <Heading>{t('marketplace.aboutPromiseTitle')}</Heading>
          <CardGrid $columns={3} as="ul">
            {promises.map(promise => (
              <Card key={promise.key} as="li">
                <h3>{promise.title}</h3>
                <p>{promise.text}</p>
              </Card>
            ))}
          </CardGrid>
        </Section>

        <CtaBand>
          <Heading>{t('marketplace.aboutCta')}</Heading>
          <CtaLinks>
            <CtaLink to={ROUTES.ONE_CLICK_BOOKING}>
              {t('storefront.planCardCta')}
            </CtaLink>
            <CtaSecondary to={ROUTES.SHOP}>
              {t('storefront.navAllServices')}
            </CtaSecondary>
          </CtaLinks>
        </CtaBand>
      </Page>
    </StoreLayout>
  );
}
