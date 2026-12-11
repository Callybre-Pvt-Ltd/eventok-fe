import { ArrowRight, MapPin } from 'lucide-react';
import { useTranslation } from 'react-i18next';
import { ROUTES } from '@/constants/routes';
import {
  Section,
  SectionInner,
  SectionTitle,
} from '@/components/storefront/shared/styled';
import { photography } from '@/design-system/tokens/photography';
import { formatPrice } from '@/utils/storefront/pricing';
import { useVenuesSection } from './helper';
import {
  BannerCopy,
  BannerCta,
  BannerCtaIcon,
  BannerEyebrow,
  BannerMediaWrap,
  BannerTitle,
  BannerVisual,
  BannerWrap,
  ListHead,
  VenueBody,
  VenueButton,
  VenueCard,
  VenueFoot,
  VenueGrid,
  VenueImage,
  VenueMeta,
  VenueName,
  VenuePrice,
  VenueTag,
  VenueUnit,
} from './styled';

export function VenuesSection() {
  const { t } = useTranslation();
  const { venues } = useVenuesSection();

  return (
    <Section style={{ paddingTop: '0.75rem', paddingBottom: '1.25rem' }}>
      <SectionInner>
        <BannerWrap>
          <BannerCopy>
            <BannerEyebrow>{t('storefront.venuesEyebrow')}</BannerEyebrow>
            <BannerTitle>
              Select cafes &amp; venues for your event <span>from EventOK</span>
            </BannerTitle>
            <BannerCta href={`${ROUTES.SHOP}?category=cafe-booking`}>
              <span>{t('storefront.venuesCta')}</span>
              <BannerCtaIcon>
                <ArrowRight size={12} />
              </BannerCtaIcon>
            </BannerCta>
          </BannerCopy>

          <BannerMediaWrap>
            <BannerVisual
              src={photography.hero.venueDark}
              alt="Decorated Indian rooftop cafe setup"
              loading="lazy"
            />
          </BannerMediaWrap>
        </BannerWrap>

        {venues.length > 0 && (
          <>
            <ListHead>
              <SectionTitle>{t('storefront.venuesListTitle')}</SectionTitle>
            </ListHead>
            <VenueGrid>
              {venues.map(venue => (
                <VenueCard key={venue.id}>
                  <VenueImage
                    src={venue.image}
                    alt={venue.name}
                    loading="lazy"
                  />
                  <VenueBody>
                    <VenueName>{venue.name}</VenueName>
                    <VenueMeta>
                      <MapPin size={12} />
                      {venue.location}
                    </VenueMeta>
                    <VenueTag>{venue.tag}</VenueTag>
                    <VenueFoot>
                      <span>
                        <VenuePrice>
                          {formatPrice(venue.startingPricePerPerson)}
                        </VenuePrice>
                        <VenueUnit>{t('storefront.perPerson')}</VenueUnit>
                      </span>
                      <VenueButton
                        href={`${ROUTES.SHOP}?category=cafe-booking`}
                      >
                        {t('storefront.venuesView')}
                      </VenueButton>
                    </VenueFoot>
                  </VenueBody>
                </VenueCard>
              ))}
            </VenueGrid>
          </>
        )}
      </SectionInner>
    </Section>
  );
}
