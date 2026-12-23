import { BadgeCheck, Camera, Star } from 'lucide-react';
import { useTranslation } from 'react-i18next';
import type { CatalogService } from '@/types/catalog';
import { photoProps } from '@/utils/images';
import { getCategoryPhoto } from '@/utils/storefront/category-photos';
import { usePdpGallery } from './helper';
import {
  Badge,
  BadgeRow,
  Frame,
  Image,
  RatingBadge,
  SampleNote,
  Thumb,
  ThumbImage,
  Thumbs,
  VerifiedBadge,
} from './styled';

export function PdpGallery({ service }: { service: CatalogService }) {
  const { t } = useTranslation();
  const hasImages = service.images.length > 0;
  const gallery = usePdpGallery(Math.max(service.images.length, 1));

  return (
    <div>
      <Frame $compact={!hasImages}>
        {hasImages ? (
          <Image
            key={gallery.index}
            {...photoProps(service.images[gallery.index], 'main')}
            alt={service.title}
            fetchPriority="high"
          />
        ) : (
          <>
            <Image
              {...photoProps(getCategoryPhoto(service.categorySlug), 'main')}
              alt=""
              fetchPriority="high"
            />
            <SampleNote>
              {t('storefront.pdpSamplePhoto', { category: service.tags[0] })}
            </SampleNote>
          </>
        )}
        <BadgeRow>
          <VerifiedBadge>
            <BadgeCheck size={13} />
            {t('storefront.pdpVerified')}
          </VerifiedBadge>
          {hasImages ? (
            <Badge>
              <Camera size={13} />
              {t('storefront.pdpPhotoCount', {
                current: gallery.index + 1,
                total: service.images.length,
              })}
            </Badge>
          ) : null}
        </BadgeRow>
        {service.reviewCount > 0 && (
          <RatingBadge>
            <Star size={13} />
            {t('storefront.pdpRating', {
              rating: service.rating,
              count: service.reviewCount,
            })}
          </RatingBadge>
        )}
      </Frame>

      {service.images.length > 1 && (
        <Thumbs>
          {service.images.map((image, position) => (
            <Thumb
              key={image}
              type="button"
              $active={position === gallery.index}
              onClick={() => gallery.setIndex(position)}
            >
              <ThumbImage
                {...photoProps(image, 'thumb')}
                alt=""
                loading="lazy"
              />
            </Thumb>
          ))}
        </Thumbs>
      )}
    </div>
  );
}
