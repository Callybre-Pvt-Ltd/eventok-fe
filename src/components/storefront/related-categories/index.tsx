import { useTranslation } from 'react-i18next';
import { CategoryCard } from '@/components/storefront/category-card';
import { useRelatedCategories } from './helper';
import { Grid, Heading, Wrap } from './styled';

/** Other categories for the same celebration as `slug`, or the busiest ones without it. */
export function RelatedCategories({
  slug,
  title,
}: {
  slug?: string;
  title?: string;
}) {
  const { t } = useTranslation();
  const categories = useRelatedCategories(slug);

  if (!categories.length) return null;

  return (
    <Wrap>
      <Heading>{title ?? t('storefront.relatedCategories')}</Heading>
      <Grid>
        {categories.map(category => (
          <CategoryCard key={category.id} category={category} />
        ))}
      </Grid>
    </Wrap>
  );
}
