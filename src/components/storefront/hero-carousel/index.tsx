import { ArrowRight, ChevronLeft, ChevronRight, ImagePlus } from 'lucide-react';
import { useTranslation } from 'react-i18next';
import { ROUTES } from '@/constants/routes';
import { photography } from '@/design-system/tokens/photography';
import { useAuth } from '@/hooks/auth/use-auth';
import { useTheme } from '@/theme/useTheme';
import { photoProps } from '@/utils/images';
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
  ManageLink,
  OfferBg,
  OfferBody,
  OfferCard,
  OfferCtaPill,
  OfferHeadline,
  OfferScrim,
  OfferSub,
  PrimaryCta,
  PromoStack,
  QuickGrid,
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
    labelKey: 'storefront.navBirthday',
    img: photography.birthdays[0],
    to: `${ROUTES.SHOP}?event=birthday`,
  },
  {
    labelKey: 'storefront.navAnniversary',
    img: photography.anniversary[0],
    to: `${ROUTES.SHOP}?event=anniversary`,
  },
  {
    labelKey: 'storefront.navBabyShower',
    img: photography.birthdays[2],
    to: `${ROUTES.SHOP}?event=baby-shower`,
  },
  {
    labelKey: 'storefront.navWedding',
    img: photography.weddings[0],
    to: `${ROUTES.SHOP}?event=wedding`,
  },
];

export function HeroCarousel() {
  const { t } = useTranslation();
  const hero = useHeroCarousel();
  const { mode } = useTheme();
  const { session } = useAuth();
  const canManageHero =
    session?.user.role === 'admin' || session?.user.role === 'super_admin';

  return (
    <HeroSection>
      <HeroBento>
        <HeroWrap>
          {canManageHero && (
            <ManageLink to={ROUTES.ADMIN_HERO_SLIDES}>
              <ImagePlus size={14} aria-hidden="true" />
              {t('storefront.heroManageSlides')}
            </ManageLink>
          )}
          {hero.slides.map((slide, position) => {
            const heroImage =
              mode === 'light'
                ? slide.imageLight || slide.image
                : slide.imageDark || slide.image;
            const altText =
              [
                slide.eyebrow,
                slide.titleLead,
                slide.titleAccent,
                slide.titleTrail,
              ]
                .filter(Boolean)
                .join(' ') || t('storefront.heroExplore');

            return (
              <Slide key={slide.id} $active={position === hero.index}>
                {hero.hasPhoto(position) && (
                  <SlideImage
                    {...photoProps(heroImage, 'main')}
                    alt={altText}
                    fetchPriority={position === 0 ? 'high' : 'low'}
                    $position={slide.objectPosition}
                  />
                )}
                <Scrim />
                <Content>
                  {slide.eyebrow && <Eyebrow>{slide.eyebrow}</Eyebrow>}
                  {(slide.titleLead ||
                    slide.titleAccent ||
                    slide.titleTrail) && (
                    <Title>
                      {slide.titleLead}
                      {(slide.titleAccent || slide.titleTrail) && (
                        <Accent>
                          {slide.titleAccent} {slide.titleTrail}
                        </Accent>
                      )}
                    </Title>
                  )}
                  {slide.subtitle && <Subtitle>{slide.subtitle}</Subtitle>}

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
            <OfferBg
              {...photoProps(photography.hero.venue, 'half')}
              alt=""
              loading="lazy"
            />
            <OfferScrim />
            <OfferBody>
              <OfferHeadline>{t('storefront.planCardTitle')}</OfferHeadline>
              <OfferSub>{t('storefront.planCardText')}</OfferSub>
              <OfferCtaPill>
                {t('storefront.planCardCta')} <ArrowRight size={15} />
              </OfferCtaPill>
            </OfferBody>
          </OfferCard>

          <QuickPlannerCard>
            <div>
              <QuickTitle>{t('storefront.occasionTitle')}</QuickTitle>
              <QuickSub>{t('storefront.occasionText')}</QuickSub>
            </div>
            <QuickGrid>
              {QUICK_EVENTS.map(item => (
                <QuickTile key={item.labelKey} to={item.to}>
                  <img
                    {...photoProps(item.img, 'thumb')}
                    alt=""
                    loading="lazy"
                  />
                  <span>{t(item.labelKey)}</span>
                </QuickTile>
              ))}
            </QuickGrid>
          </QuickPlannerCard>
        </PromoStack>
      </HeroBento>
    </HeroSection>
  );
}
