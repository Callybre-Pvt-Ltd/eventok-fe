import { useState } from 'react';
import { BadgeCheck, Camera, Palette, Sparkles, Star } from 'lucide-react';
import { useTranslation } from 'react-i18next';
import { ImageColorCustomizer } from '@/components/storefront/image-color-customizer';
import type {
  CatalogService,
  ImageCustomizationSelection,
  ServiceImageMedia,
} from '@/types/catalog';
import { usePdpGallery } from './helper';
import {
  ActivePreviewBar,
  Badge,
  BadgeRow,
  Chip,
  Chips,
  CustomizeButton,
  EmptyFrame,
  Frame,
  Image,
  MiniBtn,
  PreviewBarActions,
  RatingBadge,
  Thumb,
  ThumbImage,
  Thumbs,
  VerifiedBadge,
} from './styled';

interface PdpGalleryProps {
  service: CatalogService;
  customization?: ImageCustomizationSelection;
  onChangeCustomization?: (next?: ImageCustomizationSelection) => void;
}

export function PdpGallery({
  service,
  customization,
  onChangeCustomization,
}: PdpGalleryProps) {
  const { t } = useTranslation();
  const [studioOpen, setStudioOpen] = useState(false);
  const hasImages = service.images.length > 0;
  const gallery = usePdpGallery(Math.max(service.images.length, 1));

  const currentMedia: ServiceImageMedia | null = hasImages
    ? service.imageMedia?.[gallery.index] ?? {
        id: `local-${gallery.index}`,
        imageUrl: service.images[gallery.index],
        displayOrder: gallery.index,
        isColorCustomizable: true,
        customizableElements: [],
      }
    : null;

  const canCustomize = Boolean(
    currentMedia && currentMedia.isColorCustomizable !== false,
  );

  const showingCustomOnCurrent = Boolean(
    customization &&
      currentMedia &&
      (customization.imageId === currentMedia.id ||
        customization.originalUrl === currentMedia.imageUrl),
  );

  const displayedSrc = showingCustomOnCurrent
    ? customization?.previewUrl || service.images[gallery.index]
    : service.images[gallery.index];

  return (
    <div>
      <Frame>
        {hasImages ? (
          <Image src={displayedSrc} alt={service.title} />
        ) : (
          <EmptyFrame>Photos coming soon</EmptyFrame>
        )}
        {canCustomize && onChangeCustomization ? (
          <CustomizeButton
            type="button"
            onClick={() => setStudioOpen(true)}
            title={t('storefront.pdpCustomizeHint')}
          >
            <Palette size={13} />
            {t('storefront.pdpCustomizeColours')}
          </CustomizeButton>
        ) : null}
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

      {customization ? (
        <ActivePreviewBar>
          <div>
            <strong>Colour Preview: {customization.combinationName}</strong>
            {customization.selections[0] ? (
              <span>
                {' '}
                · {customization.selections[0].objectName} (
                {customization.selections[0].colorNames.join(' & ')})
              </span>
            ) : null}
            <div style={{ color: 'var(--color-text-secondary)', marginTop: 2 }}>
              {t('storefront.pdpColorDisclaimer')}
            </div>
          </div>
          <PreviewBarActions>
            {onChangeCustomization ? (
              <>
                <MiniBtn type="button" onClick={() => setStudioOpen(true)}>
                  Edit
                </MiniBtn>
                <MiniBtn
                  type="button"
                  onClick={() => onChangeCustomization(undefined)}
                >
                  Reset Original
                </MiniBtn>
              </>
            ) : null}
          </PreviewBarActions>
        </ActivePreviewBar>
      ) : null}

      {service.images.length > 1 && (
        <Thumbs>
          {service.images.map((image, position) => (
            <Thumb
              key={image}
              type="button"
              $active={position === gallery.index}
              onClick={() => gallery.setIndex(position)}
            >
              <ThumbImage src={image} alt="" loading="lazy" />
            </Thumb>
          ))}
        </Thumbs>
      )}

      <Chips>
        {service.attributes.map(attribute => (
          <Chip key={attribute}>
            <Sparkles size={12} />
            {attribute}
          </Chip>
        ))}
      </Chips>

      {studioOpen && currentMedia && onChangeCustomization ? (
        <ImageColorCustomizer
          open={studioOpen}
          onClose={() => setStudioOpen(false)}
          serviceId={service.id}
          serviceTitle={service.title}
          image={currentMedia}
          initialSelection={customization}
          onApply={onChangeCustomization}
        />
      ) : null}
    </div>
  );
}
