import { useTranslation } from 'react-i18next';
import { CategoryCard } from '@/components/storefront/category-card';
import { useRelatedCategories } from './helper';
import { Grid, Heading, Wrap } from './styled';

/** Other categories for the same celebration as `slug`. */
export function RelatedCategories({ slug }: { slug: string }) {
  const { t } = useTranslation();
  const categories = useRelatedCategories(slug);

  if (!categories.length) return null;

  return (
    <Wrap>
      <Heading>{t('storefront.relatedCategories')}</Heading>
      <Grid>
        {categories.map(category => (
          <CategoryCard key={category.id} category={category} />
        ))}
      </Grid>
    </Wrap>
  );
}
