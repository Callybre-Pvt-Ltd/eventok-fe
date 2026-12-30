import { getCategoryPhoto } from '@/utils/storefront/category-photos';
import { photoProps } from '@/utils/images';
import type { CatalogCategory } from '@/types/catalog';
import { Name, NameText, Photo, PhotoWrap, Root } from './styled';

interface CategoryCardProps {
  category: Pick<CatalogCategory, 'name' | 'slug'>;
  decorative?: boolean;
}

export function CategoryCard({
  category,
  decorative = false,
}: CategoryCardProps) {
  return (
    <Root
      to={`/category/${category.slug}`}
      tabIndex={decorative ? -1 : undefined}
      aria-hidden={decorative || undefined}
    >
      <PhotoWrap>
        <Photo
          {...photoProps(getCategoryPhoto(category.slug), 'card')}
          alt=""
          loading="lazy"
        />
      </PhotoWrap>
      <Name>
        <NameText>{category.name}</NameText>
      </Name>
    </Root>
  );
}
