import { useMemo, useState } from 'react';
import {
  ArrowRight,
  Baby,
  Building2,
  Cake,
  Camera,
  Clapperboard,
  DoorOpen,
  Flower2,
  Gem,
  Gift,
  Heart,
  Home,
  Lightbulb,
  Palette,
  PartyPopper,
  Sparkles,
  Tent,
  UtensilsCrossed,
} from 'lucide-react';
import { AnimatePresence, motion } from 'framer-motion';
import { useTranslation } from 'react-i18next';
import {
  Section,
  SectionInner,
  SectionSubtitle,
  SectionTitle,
} from '@/components/storefront/shared/styled';
import { EVENT_TYPE_FILTERS } from '@/constants/catalog';
import { getCategoryPhoto } from '@/pages/categories/helper';
import { staggerContainer, viewportOnce } from '@/utils/motion';
import type { CatalogEventType } from '@/types/catalog';
import { useCategoryTiles } from './helper';
import {
  EyebrowBadge,
  FilterContainer,
  FilterPill,
  FilterPillCount,
  FilterScroll,
  FooterExploreBtn,
  FooterExploreCard,
  FooterExploreText,
  FooterExploreWrap,
  Grid,
  HeaderWrap,
  Tile,
  TileAction,
  TileBadge,
  TileBody,
  TileHoverAction,
  TileImage,
  TileMedia,
  TileName,
  TileOverlay,
  TileSubtitle,
  TileTitleWrap,
} from './styled';

interface CategoryTilesProps {
  limit?: number;
  tint?: boolean;
  hrefPrefix?: string;
  showFooterExplore?: boolean;
}

const EVENT_TYPE_LABELS: Record<CatalogEventType, string> = {
  wedding: 'Wedding',
  birthday: 'Birthday',
  anniversary: 'Anniversary',
  'baby-shower': 'Baby Shower',
  corporate: 'Corporate',
  'home-decoration': 'Home Decor',
};

const CATEGORY_ICON_MAP: Record<
  string,
  React.ComponentType<{ size?: number; className?: string }>
> = {
  Sparkles,
  Baby,
  PartyPopper,
  Cake,
  Building2,
  Heart,
  DoorOpen,
  Flower: Flower2,
  Flower2,
  Home,
  Lightbulb,
  Camera,
  Clapperboard,
  Tent,
  Palette,
  Gem,
  Gift,
  UtensilsCrossed,
};

export function CategoryTiles({
  limit,
  tint = true,
  hrefPrefix = '/category',
  showFooterExplore = true,
}: CategoryTilesProps) {
  const { t } = useTranslation();
  const { categories } = useCategoryTiles(limit);
  const [activeFilter, setActiveFilter] = useState<CatalogEventType | 'all'>(
    'all',
  );

  const categoryCounts = useMemo(() => {
    const counts: Record<string, number> = { all: categories.length };
    categories.forEach(cat => {
      counts[cat.eventType] = (counts[cat.eventType] || 0) + 1;
    });
    return counts;
  }, [categories]);

  const filteredCategories = useMemo(() => {
    if (activeFilter === 'all') return categories;
    return categories.filter(category => category.eventType === activeFilter);
  }, [categories, activeFilter]);

  return (
    <Section $tint={tint}>
      <SectionInner>
        <HeaderWrap>
          <EyebrowBadge>
            <Sparkles size={13} />
            <span>
              {t('storefront.builderEyebrow', 'Custom Event Packages')}
            </span>
          </EyebrowBadge>
          <SectionTitle>{t('storefront.builderTitle')}</SectionTitle>
          <SectionSubtitle>{t('storefront.builderSubtitle')}</SectionSubtitle>
        </HeaderWrap>

        <FilterContainer>
          <FilterScroll>
            {EVENT_TYPE_FILTERS.map(filter => {
              const count = categoryCounts[filter.value] ?? 0;
              if (filter.value !== 'all' && count === 0) return null;

              return (
                <FilterPill
                  key={filter.value}
                  type="button"
                  $active={activeFilter === filter.value}
                  onClick={() => setActiveFilter(filter.value)}
                >
                  <span>{filter.label}</span>
                  <FilterPillCount $active={activeFilter === filter.value}>
                    {count}
                  </FilterPillCount>
                </FilterPill>
              );
            })}
          </FilterScroll>
        </FilterContainer>

        <motion.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={viewportOnce}
        >
          <Grid>
            <AnimatePresence mode="popLayout">
              {filteredCategories.map(category => {
                const photo = getCategoryPhoto(category.slug);
                const badgeLabel =
                  EVENT_TYPE_LABELS[category.eventType] || 'Celebration';
                const CategoryIcon =
                  (category.icon && CATEGORY_ICON_MAP[category.icon]) ||
                  Sparkles;

                return (
                  <motion.div
                    key={category.id}
                    layout
                    initial={{ opacity: 0, y: 16, scale: 0.96 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    exit={{
                      opacity: 0,
                      scale: 0.92,
                      transition: { duration: 0.2 },
                    }}
                    transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
                    style={{ display: 'flex', width: '100%', height: '100%' }}
                  >
                    <Tile to={`${hrefPrefix}/${category.slug}`}>
                      <TileMedia>
                        <TileBadge>
                          <CategoryIcon size={11} />
                          <span>{badgeLabel}</span>
                        </TileBadge>
                        <TileImage
                          src={photo}
                          alt={category.name}
                          loading="lazy"
                        />
                        <TileOverlay />
                        <TileHoverAction>
                          <span>Build Package</span>
                          <ArrowRight size={11} />
                        </TileHoverAction>
                      </TileMedia>
                      <TileBody>
                        <TileTitleWrap>
                          <TileName>{category.name}</TileName>
                          <TileSubtitle>Explore packages</TileSubtitle>
                        </TileTitleWrap>
                        <TileAction aria-hidden="true">
                          <ArrowRight size={14} />
                        </TileAction>
                      </TileBody>
                    </Tile>
                  </motion.div>
                );
              })}
            </AnimatePresence>
          </Grid>
        </motion.div>

        {showFooterExplore && (
          <FooterExploreWrap>
            <FooterExploreCard>
              <FooterExploreText>
                <strong>Looking for individual services instead?</strong>{' '}
                Explore our curated marketplace with verified event partners.
              </FooterExploreText>
              <FooterExploreBtn to="/shop">
                <span>Browse All Services</span>
                <ArrowRight size={14} />
              </FooterExploreBtn>
            </FooterExploreCard>
          </FooterExploreWrap>
        )}
      </SectionInner>
    </Section>
  );
}
