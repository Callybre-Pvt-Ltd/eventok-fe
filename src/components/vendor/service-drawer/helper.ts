import { useServicePhotos } from '@/hooks/vendor/use-service-photos';
import type { VendorApiService } from '@/services/vendorService';
import { readIncludedItems, servicePrice } from '@/utils/vendor-services';

export function useServiceDetails(service: VendorApiService) {
  const { photos } = useServicePhotos(service.id);
  return {
    photos,
    pricing: servicePrice(service),
    included: readIncludedItems(
      service.included_items,
      service.whats_included,
    ).map(item =>
      item.quantity ? `${item.name} · ${item.quantity}` : item.name,
    ),
    policies: service.cancellation_policy ?? [],
    goodToKnow: service.good_to_know ?? [],
  };
}
