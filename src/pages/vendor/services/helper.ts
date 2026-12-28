import { useMemo, useState } from 'react';
import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import { message, Modal } from 'antd';
import { useTranslation } from 'react-i18next';
import { useNavigate } from 'react-router-dom';
import type { ServiceActions } from '@/components/vendor/service-list/helper';
import { ROUTES } from '@/constants/routes';
import { SERVICE_CHANGE_QUERIES } from '@/constants/vendor-services';
import { useMyServices } from '@/hooks/vendor/use-my-catalog';
import { useMyVendor } from '@/hooks/vendor/use-my-vendor';
import { categoryService, vendorService } from '@/services';
import type { VendorApiService } from '@/services/vendorService';

export const SERVICES_PAGE_SIZE = 10;

const STATUS_FILTERS = ['ALL', 'PUBLISHED', 'DRAFT', 'ARCHIVED'] as const;
const LIST_QUERIES = SERVICE_CHANGE_QUERIES.filter(
  key => !key.includes('service-images'),
);

type StatusFilter = (typeof STATUS_FILTERS)[number];

export function useVendorServices() {
  const { t } = useTranslation();
  const navigate = useNavigate();
  const queryClient = useQueryClient();
  const vendorState = useMyVendor();
  const { vendorId, isApproved } = vendorState;
  const servicesQuery = useMyServices(vendorId);
  const categoriesQuery = useQuery({
    queryKey: ['categories', 'active'],
    queryFn: async () => {
      const res = await categoryService.getAll();
      if (res.error) throw new Error(res.error);
      return res.data ?? [];
    },
  });

  const [search, setSearch] = useState('');
  const [status, setStatus] = useState<StatusFilter>('ALL');
  const [page, setPage] = useState(1);
  const [selectedId, setSelectedId] = useState<string | null>(null);

  const services = useMemo(
    () => servicesQuery.data ?? [],
    [servicesQuery.data],
  );
  const categories = useMemo(
    () => categoriesQuery.data ?? [],
    [categoriesQuery.data],
  );

  const filtered = useMemo(() => {
    const term = search.trim().toLowerCase();
    return services.filter(service => {
      if (status !== 'ALL' && service.status !== status) return false;
      if (!term) return true;
      const category = categories.find(c => c.id === service.category_id);
      return [service.title, category?.name].some(text =>
        text?.toLowerCase().includes(term),
      );
    });
  }, [services, categories, search, status]);

  const refresh = (queries = SERVICE_CHANGE_QUERIES) =>
    Promise.all(
      queries.map(queryKey => queryClient.invalidateQueries({ queryKey })),
    );

  const toggle = useMutation({
    mutationFn: async (service: VendorApiService) => {
      // The API has no paused state: an unpublished service is a draft again.
      const next = service.status === 'PUBLISHED' ? 'DRAFT' : 'PUBLISHED';
      const res = await vendorService.updateService(service.id, {
        status: next,
      });
      if (res.error) throw new Error(res.error);
      return next;
    },
    onSuccess: next => {
      message.success(
        next === 'DRAFT'
          ? t('vendor.serviceUnpublished')
          : isApproved
          ? t('vendor.serviceNowLive')
          : t('vendor.serviceLiveOnApproval'),
      );
      return refresh();
    },
    onError: (error: Error) => message.error(error.message),
  });

  const remove = useMutation({
    mutationFn: async (serviceId: string) => {
      const res = await vendorService.deleteService(serviceId);
      if (res.error) throw new Error(res.error);
    },
    onSuccess: () => {
      message.success(t('vendor.serviceDeleted'));
      // Its photos are gone too, so only the lists are worth asking for again.
      return refresh(LIST_QUERIES);
    },
    onError: (error: Error) => message.error(error.message),
  });

  const edit = (serviceId: string) =>
    navigate(`${ROUTES.VENDOR_SERVICES}/${serviceId}/edit`);

  const actions: ServiceActions = {
    busyId: toggle.isPending
      ? toggle.variables.id
      : remove.isPending
      ? remove.variables
      : null,
    open: service => setSelectedId(service.id),
    edit,
    toggle: toggle.mutate,
    remove: service =>
      Modal.confirm({
        title: t('vendor.deleteServiceTitle', { name: service.title }),
        content: t('vendor.deleteServiceBody'),
        okText: t('vendor.deleteService'),
        okButtonProps: { danger: true },
        cancelText: t('common.cancel'),
        onOk: () => remove.mutateAsync(service.id).catch(() => undefined),
      }),
  };

  return {
    services: filtered.slice(
      (page - 1) * SERVICES_PAGE_SIZE,
      page * SERVICES_PAGE_SIZE,
    ),
    matching: filtered.length,
    total: services.length,
    categories,
    page,
    setPage,
    search,
    changeSearch: (next: string) => {
      setSearch(next);
      setPage(1);
    },
    status,
    changeStatus: (next: StatusFilter) => {
      setStatus(next);
      setPage(1);
    },
    resetFilters: () => {
      setSearch('');
      setStatus('ALL');
      setPage(1);
    },
    filters: STATUS_FILTERS.map(value => ({
      value,
      label: t(`vendor.serviceFilter_${value}`, {
        count:
          value === 'ALL'
            ? services.length
            : services.filter(service => service.status === value).length,
      }),
    })),
    liveLabel: isApproved
      ? t('vendor.serviceStatus_PUBLISHED')
      : t('vendor.liveOnApproval'),
    selected: services.find(service => service.id === selectedId) ?? null,
    closeDetails: () => setSelectedId(null),
    actions,
    isLoading: vendorState.isLoading || servicesQuery.isLoading,
    isError: servicesQuery.isError || (vendorState.isError && !vendorId),
    refetch: () => {
      vendorState.refetch();
      if (vendorId) void servicesQuery.refetch();
    },
  };
}
