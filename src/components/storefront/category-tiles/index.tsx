import { ArrowRight } from 'lucide-react';
import { useTranslation } from 'react-i18next';
import { ChipGroup } from '@/components/global/chip-group';
import { CategoryCard } from '@/components/storefront/category-card';
import { CategoryGrid } from '@/components/storefront/category-card/styled';
import {
  Section,
  SectionHead,
  SectionInner,
  SectionTitle,
  TextLink,
} from '@/components/storefront/shared/styled';
import { ROUTES } from '@/constants/routes';
import { useCategoryTiles } from './helper';
import { FilterRow } from './styled';

interface CategoryTilesProps {
  limit?: number;
}

export function CategoryTiles({ limit }: CategoryTilesProps) {
  const { t } = useTranslation();
  const tiles = useCategoryTiles(limit);

  return (
    <Section>
      <SectionInner>
        <SectionHead>
          <SectionTitle>{t('storefront.categoriesTitle')}</SectionTitle>
          <TextLink to={ROUTES.CATEGORIES}>
            {t('storefront.categoriesAll')}
            <ArrowRight size={15} aria-hidden="true" />
          </TextLink>
        </SectionHead>

        <FilterRow>
          <ChipGroup
            label={t('storefront.shopEventType')}
            options={tiles.filters}
            value={tiles.filter}
            onChange={tiles.setFilter}
          />
        </FilterRow>

        <CategoryGrid>
          {tiles.categories.map(category => (
            <CategoryCard key={category.id} category={category} />
          ))}
        </CategoryGrid>
      </SectionInner>
    </Section>
  );
}
