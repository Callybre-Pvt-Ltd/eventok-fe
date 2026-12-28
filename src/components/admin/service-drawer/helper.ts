import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import { message } from 'antd';
import { useTranslation } from 'react-i18next';
import { apiRequest } from '@/api/client';
import { vendorService } from '@/services';
import type { ApiServiceImage } from '@/services/marketplaceService';
import type { AdminApiService } from '@/services/vendorService';

export type ServiceAction = 'unpublish' | 'delete';

export function useServiceDrawer(
  service: AdminApiService,
  onClose: () => void,
) {
  const { t } = useTranslation();
  const queryClient = useQueryClient();

  /** Sent with auth: photos of drafts and unapproved vendors are hidden from the public. */
  const images = useQuery({
    queryKey: ['admin-service-images', service.id],
    queryFn: () =>
      apiRequest<ApiServiceImage[]>(`/services/${service.id}/images`),
  });

  const addons = useQuery({
    queryKey: ['admin-service-addons', service.id],
    queryFn: async () => {
      const res = await vendorService.listServiceAddons(service.id);
      if (res.error) throw new Error(res.error);
      return res.data ?? [];
    },
  });

  const mutation = useMutation({
    mutationFn: async (action: ServiceAction) => {
      const res =
        action === 'delete'
          ? await vendorService.deleteAdminService(service.id)
          : await vendorService.updateAdminServiceStatus(service.id, 'DRAFT');
      if (res.error) throw new Error(res.error);
    },
    onSuccess: async (_data, action) => {
      message.success(t(`admin.serviceActions.${action}.success`));
      onClose();
      await Promise.all(
        [['admin-services'], ['admin', 'categories']].map(queryKey =>
          queryClient.invalidateQueries({ queryKey }),
        ),
      );
    },
    onError: (error: Error) => message.error(error.message),
  });

  const actions: ServiceAction[] =
    service.status === 'PUBLISHED'
      ? ['delete', 'unpublish']
      : service.status === 'DRAFT'
      ? ['delete']
      : [];

  return {
    images,
    addons,
    actions,
    run: mutation.mutate,
    pendingAction: mutation.isPending ? mutation.variables : null,
    lists: [
      { title: t('admin.serviceIncluded'), items: service.whats_included },
      { title: t('admin.serviceGoodToKnow'), items: service.good_to_know },
      {
        title: t('admin.serviceCancellation'),
        items: service.cancellation_policy,
      },
    ].filter(list => list.items && list.items.length > 0),
  };
}
