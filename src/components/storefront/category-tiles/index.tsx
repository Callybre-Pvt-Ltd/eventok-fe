import { useState } from 'react';
import { ArrowRight, Pause, Play } from 'lucide-react';
import { useTranslation } from 'react-i18next';
import { ChipGroup } from '@/components/global/chip-group';
import { CategoryCard } from '@/components/storefront/category-card';
import { CategoryGrid } from '@/components/storefront/category-card/styled';
import { LinkTile } from '@/components/storefront/link-tile';
import {
  Section,
  SectionHead,
  SectionInner,
  SectionTitle,
  TextLink,
} from '@/components/storefront/shared/styled';
import { useCategoryTiles } from './helper';
import {
  FilterRow,
  HeadControls,
  MarqueeSlot,
  MarqueeTrack,
  MarqueeViewport,
  PauseButton,
} from './styled';

interface CategoryTilesProps {
  limit?: number;
  autoMove?: boolean;
}

export function CategoryTiles({ limit, autoMove = false }: CategoryTilesProps) {
  const { t } = useTranslation();
  const tiles = useCategoryTiles(limit);
  const [paused, setPaused] = useState(false);

  const useMarquee = autoMove && tiles.categories.length > 3;
  const durationSec = Math.max(tiles.categories.length * 2.2, 18);

  return (
    <Section>
      <SectionInner>
        <SectionHead>
          <SectionTitle>{t('storefront.categoriesTitle')}</SectionTitle>
          <HeadControls>
            {useMarquee && (
              <PauseButton
                type="button"
                aria-pressed={paused}
                aria-label={t(
                  paused
                    ? 'storefront.categoriesPlay'
                    : 'storefront.categoriesPause',
                )}
                onClick={() => setPaused(prev => !prev)}
              >
                {paused ? (
                  <Play size={15} aria-hidden="true" />
                ) : (
                  <Pause size={15} aria-hidden="true" />
                )}
              </PauseButton>
            )}
            <TextLink to={tiles.shopHref}>
              {t('storefront.categoriesAll')}
              <ArrowRight size={15} aria-hidden="true" />
            </TextLink>
          </HeadControls>
        </SectionHead>

        <FilterRow>
          <ChipGroup
            label={t('storefront.shopEventType')}
            options={tiles.filters}
            value={tiles.filter}
            onChange={tiles.setFilter}
          />
        </FilterRow>

        {useMarquee ? (
          <MarqueeViewport>
            <MarqueeTrack $durationSec={durationSec} $paused={paused}>
              {tiles.categories.map(category => (
                <MarqueeSlot key={category.id}>
                  <CategoryCard category={category} />
                </MarqueeSlot>
              ))}
              {tiles.categories.map(category => (
                <MarqueeSlot key={`${category.id}-clone`} aria-hidden="true">
                  <CategoryCard category={category} decorative />
                </MarqueeSlot>
              ))}
            </MarqueeTrack>
          </MarqueeViewport>
        ) : (
          <CategoryGrid>
            {tiles.categories.map(category => (
              <CategoryCard key={category.id} category={category} />
            ))}
            <LinkTile
              fillRow
              to={tiles.shopHref}
              title={t('storefront.categoriesExploreTitle')}
              text={t('storefront.categoriesExploreText')}
            />
          </CategoryGrid>
        )}
      </SectionInner>
    </Section>
  );
}
