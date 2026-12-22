import { Alert, Select, Switch } from 'antd';
import {
  ChevronLeft,
  ChevronRight,
  ImagePlus,
  Palette,
  Star,
  Trash2,
} from 'lucide-react';
import { useTranslation } from 'react-i18next';
import { ErrorState } from '@/components/global/error-state';
import { CUSTOMIZABLE_ELEMENT_PRESETS } from '@/constants/servicePresets';
import {
  SERVICE_IMAGE_TYPES,
  SERVICE_LIMITS,
} from '@/constants/vendor-services';
import type { ServicePhotos } from '@/hooks/vendor/use-service-photos';
import { WizardStepIntro } from '../step-intro';
import { readPickedFiles } from './helper';
import {
  DeletePhotoBtn,
  ElementsSelect,
  PhotoBtn,
  PhotoCard,
  PhotoControlGroup,
  PhotoControls,
  PhotoGrid,
  PhotoMetaPanel,
  PhotoMetaRow,
  PhotoSettingLabel,
  PhotoTag,
  PhotoTile,
  UploadHint,
  UploadZone,
} from './styled';

export function PhotosStep({ gallery }: { gallery: ServicePhotos }) {
  const { t } = useTranslation();
  const { photos, busy } = gallery;

  return (
    <>
      <WizardStepIntro
        title={t('vendor.wizard_photosTitle')}
        lead={t('vendor.wizard_photosLead')}
      />

      {gallery.isError ? (
        <ErrorState
          message={t('vendor.wizard_photosLoadError')}
          onRetry={gallery.refetch}
        />
      ) : (
        <>
          {!gallery.isLoading && photos.length === 0 && (
            <Alert
              type="warning"
              showIcon
              title={t('vendor.wizard_noPhotosWarning')}
            />
          )}
          <PhotoGrid>
            {photos.map((photo, index) => {
              const isCover = index === 0;
              const customizable = photo.is_color_customizable !== false;
              return (
                <PhotoCard key={photo.id}>
                  <PhotoTile>
                    <img
                      src={photo.image_url}
                      alt={t('vendor.wizard_photoNumber', {
                        number: index + 1,
                      })}
                    />
                    <PhotoTag $cover={isCover}>
                      {isCover
                        ? t('vendor.wizard_cover')
                        : t('vendor.wizard_photoNumber', {
                            number: index + 1,
                          })}
                    </PhotoTag>
                    <PhotoControls>
                      <PhotoControlGroup>
                        {!isCover && (
                          <PhotoBtn
                            type="button"
                            title={t('vendor.wizard_makeCover')}
                            aria-label={t('vendor.wizard_makeCover')}
                            disabled={busy}
                            onClick={() => gallery.makeCover(photo.id)}
                          >
                            <Star size={14} />
                          </PhotoBtn>
                        )}
                        <PhotoBtn
                          type="button"
                          title={t('vendor.wizard_moveLeft')}
                          aria-label={t('vendor.wizard_moveLeft')}
                          disabled={busy || index === 0}
                          onClick={() => gallery.move(index, -1)}
                        >
                          <ChevronLeft size={14} />
                        </PhotoBtn>
                        <PhotoBtn
                          type="button"
                          title={t('vendor.wizard_moveRight')}
                          aria-label={t('vendor.wizard_moveRight')}
                          disabled={busy || index === photos.length - 1}
                          onClick={() => gallery.move(index, 1)}
                        >
                          <ChevronRight size={14} />
                        </PhotoBtn>
                      </PhotoControlGroup>
                      <DeletePhotoBtn
                        type="button"
                        title={t('vendor.wizard_removePhoto')}
                        aria-label={t('vendor.wizard_removePhoto')}
                        disabled={busy}
                        onClick={() => gallery.remove(photo.id)}
                      >
                        <Trash2 size={14} />
                      </DeletePhotoBtn>
                    </PhotoControls>
                  </PhotoTile>

                  <PhotoMetaPanel>
                    <PhotoMetaRow>
                      <PhotoSettingLabel>
                        <Palette size={12} />
                        {t('vendor.wizard_colourPreview')}
                      </PhotoSettingLabel>
                      <Switch
                        size="small"
                        aria-label={t('vendor.wizard_colourPreview')}
                        checked={customizable}
                        disabled={busy}
                        onChange={checked =>
                          gallery.updateSettings(photo.id, {
                            is_color_customizable: checked,
                          })
                        }
                      />
                    </PhotoMetaRow>
                    {customizable && (
                      <ElementsSelect>
                        <Select
                          mode="tags"
                          disabled={busy}
                          maxCount={SERVICE_LIMITS.customizableElements}
                          aria-label={t('vendor.wizard_colourElements')}
                          placeholder={t('vendor.wizard_colourElements')}
                          value={photo.customizable_elements ?? []}
                          onChange={elements =>
                            gallery.updateSettings(photo.id, {
                              customizable_elements: elements,
                            })
                          }
                          options={CUSTOMIZABLE_ELEMENT_PRESETS.map(value => ({
                            value: value as string,
                            label: value as string,
                          }))}
                        />
                      </ElementsSelect>
                    )}
                  </PhotoMetaPanel>
                </PhotoCard>
              );
            })}

            {gallery.canAdd && (
              <UploadZone>
                <ImagePlus size={24} />
                <span>
                  {busy
                    ? t('vendor.wizard_working')
                    : t('vendor.wizard_addPhotos')}
                </span>
                <UploadHint>
                  {t('vendor.wizard_photoRules', {
                    max: SERVICE_LIMITS.imageMb,
                  })}
                </UploadHint>
                <input
                  type="file"
                  accept={SERVICE_IMAGE_TYPES.join(',')}
                  multiple
                  disabled={busy}
                  onChange={event =>
                    gallery.upload(readPickedFiles(event.target))
                  }
                />
              </UploadZone>
            )}
          </PhotoGrid>
        </>
      )}
    </>
  );
}
