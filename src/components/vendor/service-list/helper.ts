import { useQueries } from '@tanstack/react-query';
import dayjs from 'dayjs';
import { serviceImagesQueryKey } from '@/constants/vendor-services';
import { vendorService } from '@/services';
import type { VendorApiService } from '@/services/vendorService';

const COVER_STALE_MS = 30_000;

export interface ServiceActions {
  busyId: string | null;
  open: (service: VendorApiService) => void;
  edit: (serviceId: string) => void;
  toggle: (service: VendorApiService) => void;
  remove: (service: VendorApiService) => void;
}

/** First photo of each listed service. */
export function useServiceCovers(services: VendorApiService[]) {
  return useQueries({
    queries: services.map(service => ({
      queryKey: serviceImagesQueryKey(service.id),
      queryFn: async () => {
        const res = await vendorService.listServiceImages(service.id);
        if (res.error) throw new Error(res.error);
        return res.data ?? [];
      },
      staleTime: COVER_STALE_MS,
    })),
    combine: results => results.map(result => result.data?.[0]?.image_url),
  });
}

export const describeService = (service: VendorApiService) => ({
  createdOn: dayjs(service.created_at).format('D MMM YYYY'),
  includedCount:
    service.included_items?.length || service.whats_included?.length || 0,
  customerPrice: Number(service.customer_price ?? service.starting_price),
  isLive: service.status === 'PUBLISHED',
  // The API lets nothing leave the archive.
  canToggle: service.status !== 'ARCHIVED',
});
