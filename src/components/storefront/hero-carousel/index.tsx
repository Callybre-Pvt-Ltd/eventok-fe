import { ArrowRight, ChevronLeft, ChevronRight } from 'lucide-react';
import { useTranslation } from 'react-i18next';
import { ROUTES } from '@/constants/routes';
import { photography } from '@/design-system/tokens/photography';
import { useTheme } from '@/theme/useTheme';
import { useHeroCarousel } from './helper';
import {
  Accent,
  Arrow,
  Arrows,
  Buttons,
  Content,
  Dot,
  Dots,
  Eyebrow,
  HeroBento,
  HeroSection,
  HeroWrap,
  OfferCard,
  OfferChip,
  OfferCtaPill,
  OfferHeadline,
  OfferRibbon,
  OfferSub,
  PrimaryCta,
  PromoStack,
  QuickBadge,
  QuickGrid,
  QuickHead,
  QuickPlannerCard,
  QuickSub,
  QuickTile,
  QuickTitle,
  Scrim,
  Slide,
  SlideImage,
  Subtitle,
  Title,
} from './styled';

const QUICK_EVENTS = [
  {
    label: 'Birthday',
    img: photography.birthdays[0],
    to: `${ROUTES.SHOP}?event=birthday`,
  },
  {
    label: 'Anniversary',
    img: photography.anniversary[0],
    to: `${ROUTES.SHOP}?event=anniversary`,
  },
  {
    label: 'Baby Shower',
    img: photography.birthdays[2],
    to: `${ROUTES.SHOP}?event=baby-shower`,
  },
  {
    label: 'Wedding',
    img: photography.weddings[0],
    to: `${ROUTES.SHOP}?event=wedding`,
  },
];

export function HeroCarousel() {
  const { t } = useTranslation();
  const hero = useHeroCarousel();
  const { mode } = useTheme();

  return (
    <HeroSection>
      <HeroBento>
        <HeroWrap>
          {hero.slides.map((slide, position) => {
            const heroImage =
              mode === 'light'
                ? slide.imageLight || slide.image
                : slide.imageDark || slide.image;

            return (
              <Slide key={slide.id} $active={position === hero.index}>
                <SlideImage
                  src={heroImage}
                  alt={`${slide.titleLead} ${slide.titleAccent} ${slide.titleTrail}`}
                  loading={position === 0 ? 'eager' : 'lazy'}
                  $position={slide.objectPosition}
                />
                <Scrim />
                <Content>
                  <Eyebrow>{slide.eyebrow}</Eyebrow>
                  <Title>
                    {slide.titleLead}
                    <Accent>
                      {slide.titleAccent} {slide.titleTrail}
                    </Accent>
                  </Title>
                  <Subtitle>{slide.subtitle}</Subtitle>

                  <Buttons>
                    <PrimaryCta to={slide.ctaHref}>
                      {t('storefront.heroExplore')}
                      <ArrowRight size={15} />
                    </PrimaryCta>
                  </Buttons>
                </Content>
              </Slide>
            );
          })}

          {hero.slides.length > 1 && (
            <>
              <Dots>
                {hero.slides.map((slide, position) => (
                  <Dot
                    key={slide.id}
                    type="button"
                    $active={position === hero.index}
                    onClick={() => hero.setIndex(position)}
                    aria-label={t('storefront.heroSlideLabel', {
                      index: position + 1,
                    })}
                  />
                ))}
              </Dots>

              <Arrows>
                <Arrow
                  type="button"
                  onClick={e => {
                    e.preventDefault();
                    e.stopPropagation();
                    hero.prev();
                  }}
                  aria-label={t('storefront.heroPrev')}
                >
                  <ChevronLeft size={18} />
                </Arrow>
                <Arrow
                  type="button"
                  onClick={e => {
                    e.preventDefault();
                    e.stopPropagation();
                    hero.next();
                  }}
                  aria-label={t('storefront.heroNext')}
                >
                  <ChevronRight size={18} />
                </Arrow>
              </Arrows>
            </>
          )}
        </HeroWrap>

        <PromoStack>
          <OfferCard to={ROUTES.ONE_CLICK_BOOKING}>
            <OfferChip>One-Click Wedding Booking</OfferChip>
            <OfferRibbon>
              <OfferHeadline>Quick Smart Packages</OfferHeadline>
              <OfferSub>Or Customize Your Entire Event in 1 Request</OfferSub>
            </OfferRibbon>
            <OfferCtaPill>
              Start One-Click Booking <ArrowRight size={13} />
            </OfferCtaPill>
          </OfferCard>

          <QuickPlannerCard>
            <QuickHead>
              <QuickTitle>
                <span>Plan Your</span>
                <QuickBadge>Event Now</QuickBadge>
              </QuickTitle>
              <QuickSub>
                Book Verified Decorators for Your Special Occasions
              </QuickSub>
            </QuickHead>
            <QuickGrid>
              {QUICK_EVENTS.map(item => (
                <QuickTile key={item.label} to={item.to}>
                  <img src={item.img} alt={item.label} loading="lazy" />
                  <span>{item.label}</span>
                </QuickTile>
              ))}
            </QuickGrid>
          </QuickPlannerCard>
        </PromoStack>
      </HeroBento>
    </HeroSection>
  );
}
