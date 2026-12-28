import { getCategoryPhoto } from '@/utils/storefront/category-photos';
import { photoProps, type PhotoSize } from '@/utils/images';

export function useServicePhoto(
  image: string | null | undefined,
  categorySlug: string,
  size: PhotoSize,
) {
  return photoProps(image || getCategoryPhoto(categorySlug), size);
}
