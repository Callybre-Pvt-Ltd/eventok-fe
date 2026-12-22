import { useState } from 'react';
import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import { message } from 'antd';
import { useTranslation } from 'react-i18next';
import { vendorService } from '@/services';

export function useServiceAddons(serviceId: string) {
  const { t } = useTranslation();
  const queryClient = useQueryClient();
  const query = useQuery({
    queryKey: ['service-addons', serviceId],
    queryFn: async () => {
      const res = await vendorService.listServiceAddons(serviceId);
      if (res.error) throw new Error(res.error);
      return res.data ?? [];
    },
    enabled: !!serviceId,
  });

  const [name, setName] = useState('');
  const [description, setDescription] = useState('');
  const [price, setPrice] = useState('');

  const invalidate = () =>
    queryClient.invalidateQueries({ queryKey: ['service-addons', serviceId] });

  const createMutation = useMutation({
    mutationFn: () =>
      vendorService.createServiceAddon(serviceId, {
        name: name.trim(),
        description: description.trim() || undefined,
        price: Number(price),
      }),
    onSuccess: res => {
      if (res.error) {
        message.error(res.error);
        return;
      }
      message.success(t('vendor.wizard_addonAdded'));
      setName('');
      setDescription('');
      setPrice('');
      invalidate();
    },
    onError: (err: Error) => message.error(err.message),
  });

  const toggleMutation = useMutation({
    mutationFn: ({
      addonId,
      isActive,
    }: {
      addonId: string;
      isActive: boolean;
    }) =>
      vendorService.updateServiceAddon(serviceId, addonId, {
        is_active: isActive,
      }),
    onSuccess: res => {
      if (res.error) {
        message.error(res.error);
        return;
      }
      invalidate();
    },
  });

  const deleteMutation = useMutation({
    mutationFn: (addonId: string) =>
      vendorService.deleteServiceAddon(serviceId, addonId),
    onSuccess: res => {
      if (res.error) {
        message.error(res.error);
        return;
      }
      message.success(t('vendor.wizard_addonRemoved'));
      invalidate();
    },
  });

  const canSubmit = name.trim().length > 0 && Number(price) > 0;

  return {
    addons: query.data ?? [],
    isLoading: query.isLoading,
    isError: query.isError,
    refetch: () => void query.refetch(),
    name,
    setName,
    description,
    setDescription,
    price,
    setPrice,
    createMutation,
    toggleMutation,
    deleteMutation,
    canSubmit,
  };
}
