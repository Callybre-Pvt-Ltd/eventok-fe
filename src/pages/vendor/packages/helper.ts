import { useState } from 'react';
import { useMutation, useQueryClient } from '@tanstack/react-query';
import { message } from 'antd';
import { useTranslation } from 'react-i18next';
import type { PackageFormValues } from '@/components/vendor/package-form-modal/helper';
import { vendorPackagesQueryKey } from '@/constants/vendor-services';
import { useMyPackages, useMyServices } from '@/hooks/vendor/use-my-catalog';
import { useMyVendor } from '@/hooks/vendor/use-my-vendor';
import { vendorService } from '@/services';
import type { ApiPackage } from '@/services/vendorService';

const isSameSet = (a: string[], b: string[]) =>
  a.length === b.length && a.every(id => b.includes(id));

export function useVendorPackages() {
  const { t } = useTranslation();
  const queryClient = useQueryClient();
  const vendorState = useMyVendor();
  const { vendorId, isApproved } = vendorState;
  const packagesQuery = useMyPackages(vendorId);
  const servicesQuery = useMyServices(vendorId);

  const [formOpen, setFormOpen] = useState(false);
  const [editing, setEditing] = useState<ApiPackage | null>(null);

  const refresh = () =>
    Promise.all([
      queryClient.invalidateQueries({
        queryKey: vendorPackagesQueryKey(vendorId),
      }),
      queryClient.invalidateQueries({ queryKey: ['storefront'] }),
    ]);

  const save = useMutation({
    mutationFn: async ({
      name,
      description,
      price,
      serviceIds,
    }: PackageFormValues) => {
      const details = { name, description, price };
      const res = editing
        ? await vendorService.updatePackage(vendorId, editing.id, {
            ...details,
            // Replaced as a whole by the API, so only sent when it changed.
            ...(isSameSet(serviceIds, editing.service_ids)
              ? {}
              : { service_ids: serviceIds }),
          })
        : await vendorService.createPackage(vendorId, {
            ...details,
            service_ids: serviceIds,
          });
      if (res.error) throw new Error(res.error);
    },
    onSuccess: () => {
      message.success(
        editing
          ? t('vendor.packageSaved')
          : isApproved
          ? t('vendor.packageCreatedLive')
          : t('vendor.packageCreatedPending'),
      );
      setFormOpen(false);
      return refresh();
    },
    onError: (error: Error) => message.error(error.message),
  });

  const toggle = useMutation({
    mutationFn: async (pkg: ApiPackage) => {
      const res = await vendorService.updatePackage(vendorId, pkg.id, {
        is_active: !pkg.is_active,
      });
      if (res.error) throw new Error(res.error);
    },
    onSuccess: (_, pkg) => {
      message.success(
        pkg.is_active
          ? t('vendor.packageNowHidden')
          : isApproved
          ? t('vendor.packageNowLive')
          : t('vendor.packageLiveOnApproval'),
      );
      return refresh();
    },
    onError: (error: Error) => message.error(error.message),
  });

  const openForm = (pkg: ApiPackage | null) => {
    setEditing(pkg);
    setFormOpen(true);
  };

  const services = servicesQuery.data ?? [];

  return {
    packages: packagesQuery.data ?? [],
    services,
    hasPublishedServices: services.some(s => s.status === 'PUBLISHED'),
    activeLabel: isApproved
      ? t('vendor.packageLive')
      : t('vendor.liveOnApproval'),
    formOpen,
    formKey: `${formOpen}-${editing?.id ?? 'new'}`,
    editing,
    openForm,
    closeForm: () => setFormOpen(false),
    save,
    toggle,
    togglingId: toggle.isPending ? toggle.variables.id : null,
    isLoading:
      vendorState.isLoading ||
      packagesQuery.isLoading ||
      servicesQuery.isLoading,
    isError:
      packagesQuery.isError ||
      servicesQuery.isError ||
      (vendorState.isError && !vendorId),
    refetch: () => {
      vendorState.refetch();
      if (!vendorId) return;
      void packagesQuery.refetch();
      void servicesQuery.refetch();
    },
  };
}
