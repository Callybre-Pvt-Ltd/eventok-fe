import { useState } from 'react';
import { COMMISSION_PERCENT } from '@/constants/vendor-services';
import type { ApiPackage, VendorApiService } from '@/services/vendorService';

export interface PackageFormValues {
  name: string;
  description: string;
  price: number;
  serviceIds: string[];
}

export function usePackageForm(
  pkg: ApiPackage | null,
  services: VendorApiService[],
) {
  const [name, setName] = useState(pkg?.name ?? '');
  const [description, setDescription] = useState(pkg?.description ?? '');
  const [price, setPrice] = useState<number | null>(
    pkg ? Number(pkg.price) : null,
  );
  const [serviceIds, setServiceIds] = useState(pkg?.service_ids ?? []);

  // A service unpublished later still belongs to the package until it is removed.
  const selectable = services.filter(
    service =>
      service.status === 'PUBLISHED' || pkg?.service_ids.includes(service.id),
  );

  const packagePrice = price ?? 0;
  const individualTotal = selectable
    .filter(service => serviceIds.includes(service.id))
    .reduce((sum, service) => sum + Number(service.starting_price), 0);
  const commission = Math.round((packagePrice * COMMISSION_PERCENT) / 100);

  return {
    name,
    setName,
    description,
    setDescription,
    price,
    setPrice,
    serviceIds,
    toggleService: (id: string) =>
      setServiceIds(current =>
        current.includes(id)
          ? current.filter(existing => existing !== id)
          : [...current, id],
      ),
    selectable,
    canSubmit:
      name.trim().length > 0 && packagePrice > 0 && serviceIds.length > 0,
    preview:
      serviceIds.length > 0 && packagePrice > 0
        ? {
            individualTotal,
            savings: Math.max(0, individualTotal - packagePrice),
            commission,
            customerPrice: packagePrice + commission,
          }
        : null,
    isDearer:
      serviceIds.length > 0 &&
      packagePrice > 0 &&
      packagePrice >= individualTotal,
    values: {
      name: name.trim(),
      description: description.trim(),
      price: packagePrice,
      serviceIds,
    } satisfies PackageFormValues,
  };
}
