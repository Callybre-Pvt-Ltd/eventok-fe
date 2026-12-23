import { getCategoryPhoto } from '@/utils/storefront/category-photos';
import { photoProps } from '@/utils/images';
import type { CatalogCategory } from '@/types/catalog';
import { Name, Photo, PhotoWrap, Root } from './styled';

interface CategoryCardProps {
  category: Pick<CatalogCategory, 'name' | 'slug'>;
}

export function CategoryCard({ category }: CategoryCardProps) {
  return (
    <Root to={`/category/${category.slug}`}>
      <PhotoWrap>
        <Photo
          {...photoProps(getCategoryPhoto(category.slug), 'card')}
          alt=""
          loading="lazy"
        />
      </PhotoWrap>
      <Name>{category.name}</Name>
    </Root>
  );
}
