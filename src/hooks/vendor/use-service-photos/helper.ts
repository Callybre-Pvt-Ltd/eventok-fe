import { useState } from 'react';
import { useQuery, useQueryClient } from '@tanstack/react-query';
import { message } from 'antd';
import { useTranslation } from 'react-i18next';
import { MAX_SERVICE_IMAGES } from '@/constants/servicePresets';
import {
  SERVICE_IMAGE_TYPES,
  serviceImagesQueryKey,
} from '@/constants/vendor-services';
import { vendorService } from '@/services';
import { isTooLarge, maxPickedMb } from '@/utils/compress-image';

interface PhotoSettings {
  is_color_customizable?: boolean;
  customizable_elements?: string[];
}

export function useServicePhotos(serviceId: string | null) {
  const { t } = useTranslation();
  const queryClient = useQueryClient();
  const [busy, setBusy] = useState(false);
  const queryKey = serviceImagesQueryKey(serviceId ?? '');

  const query = useQuery({
    queryKey,
    queryFn: async () => {
      const res = await vendorService.listServiceImages(serviceId ?? '');
      if (res.error) throw new Error(res.error);
      return res.data ?? [];
    },
    enabled: Boolean(serviceId),
  });
  const photos = query.data ?? [];

  /** Runs one change at a time, then shows what the API really holds. */
  const run = async (change: (id: string) => Promise<(string | null)[]>) => {
    if (!serviceId || busy) return;
    setBusy(true);
    const errors = (await change(serviceId)).filter(Boolean);
    if (errors[0]) message.error(errors[0]);
    await Promise.all([
      queryClient.invalidateQueries({ queryKey }),
      queryClient.invalidateQueries({ queryKey: ['storefront'] }),
    ]);
    setBusy(false);
  };

  const reorder = (ids: string[]) =>
    run(async id => [
      (await vendorService.reorderServiceImages(id, ids)).error,
    ]);

  return {
    photos,
    busy,
    isLoading: query.isLoading,
    isError: query.isError,
    refetch: () => void query.refetch(),
    canAdd: photos.length < MAX_SERVICE_IMAGES,
    upload: (files: File[]) => {
      const room = MAX_SERVICE_IMAGES - photos.length;
      const valid = files.filter(file => {
        if (!SERVICE_IMAGE_TYPES.includes(file.type)) {
          message.error(t('vendor.wizard_photoType', { name: file.name }));
          return false;
        }
        if (isTooLarge(file)) {
          message.error(
            t('vendor.wizard_photoSize', {
              name: file.name,
              max: maxPickedMb(file),
            }),
          );
          return false;
        }
        return true;
      });
      if (valid.length > room) {
        message.warning(
          t('vendor.wizard_photoCount', { max: MAX_SERVICE_IMAGES }),
        );
      }
      if (valid.length === 0) return;
      void run(async id => {
        const errors: (string | null)[] = [];
        // In turn, so the photos keep the order in which they were chosen.
        for (const file of valid.slice(0, room)) {
          errors.push((await vendorService.uploadServiceImage(id, file)).error);
        }
        return errors;
      });
    },
    remove: (photoId: string) =>
      void run(async id => [
        (await vendorService.deleteServiceImage(id, photoId)).error,
      ]),
    makeCover: (photoId: string) =>
      void reorder([
        photoId,
        ...photos.filter(photo => photo.id !== photoId).map(photo => photo.id),
      ]),
    move: (index: number, direction: -1 | 1) => {
      const ids = photos.map(photo => photo.id);
      const target = index + direction;
      if (target < 0 || target >= ids.length) return;
      [ids[index], ids[target]] = [ids[target], ids[index]];
      void reorder(ids);
    },
    updateSettings: (photoId: string, settings: PhotoSettings) =>
      void run(async id => [
        (await vendorService.updateServiceImage(id, photoId, settings)).error,
      ]),
  };
}

export type ServicePhotos = ReturnType<typeof useServicePhotos>;
