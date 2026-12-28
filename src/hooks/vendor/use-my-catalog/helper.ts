import { useQuery } from '@tanstack/react-query';
import {
  vendorPackagesQueryKey,
  vendorServicesQueryKey,
} from '@/constants/vendor-services';
import { vendorService } from '@/services';

export function useMyServices(vendorId: string) {
  return useQuery({
    queryKey: vendorServicesQueryKey(vendorId),
    queryFn: async () => {
      const res = await vendorService.listAllMyServices(vendorId);
      if (res.error) throw new Error(res.error);
      return res.data ?? [];
    },
    enabled: Boolean(vendorId),
  });
}

export function useMyPackages(vendorId: string) {
  return useQuery({
    queryKey: vendorPackagesQueryKey(vendorId),
    queryFn: async () => {
      const res = await vendorService.listPackages(vendorId);
      if (res.error) throw new Error(res.error);
      return res.data ?? [];
    },
    enabled: Boolean(vendorId),
  });
}
