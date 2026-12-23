import { useTranslation } from 'react-i18next';
import type { PhotoSize } from '@/utils/images';
import { useServicePhoto } from './helper';
import { Photo, SampleLabel } from './styled';

interface ServicePhotoProps {
  image?: string | null;
  categorySlug: string;
  size: PhotoSize;
  alt?: string;
  /** For the first photo on the page, which should not wait. */
  priority?: boolean;
}

/** Fills its parent with the vendor's photo, or with a marked sample from the category. */
export function ServicePhoto({
  image,
  categorySlug,
  size,
  alt = '',
  priority = false,
}: ServicePhotoProps) {
  const { t } = useTranslation();
  const photo = useServicePhoto(image, categorySlug, size);

  return (
    <>
      <Photo
        {...photo}
        alt={alt}
        loading={priority ? 'eager' : 'lazy'}
        fetchPriority={priority ? 'high' : undefined}
        $sample={!image}
      />
      {!image && size !== 'thumb' && (
        <SampleLabel>{t('storefront.samplePhoto')}</SampleLabel>
      )}
    </>
  );
}
