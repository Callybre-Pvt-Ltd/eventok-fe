import { getCategoryPhoto } from '@/pages/categories/helper';
import type { CatalogCategory } from '@/types/catalog';
import { Name, Photo, PhotoWrap, Root } from './styled';

interface CategoryCardProps {
  category: Pick<CatalogCategory, 'name' | 'slug'>;
}

export function CategoryCard({ category }: CategoryCardProps) {
  return (
    <Root to={`/category/${category.slug}`}>
      <PhotoWrap>
        <Photo src={getCategoryPhoto(category.slug)} alt="" loading="lazy" />
      </PhotoWrap>
      <Name>{category.name}</Name>
    </Root>
  );
}
