import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import { useState } from 'react';
import { useAuth } from '@/hooks/auth/use-auth';
import { addressService } from '@/services/addressService';
import type { CustomerAddress, CustomerAddressPayload } from '@/types';

export const CUSTOMER_ADDRESSES_QUERY_KEY = ['customer-addresses'] as const;

export function useAddressesHelper() {
  const { session } = useAuth();
  const qc = useQueryClient();
  const [mutatingId, setMutatingId] = useState<string | null>(null);

  const query = useQuery({
    queryKey: CUSTOMER_ADDRESSES_QUERY_KEY,
    enabled: Boolean(session?.user),
    queryFn: async (): Promise<CustomerAddress[]> => {
      const { data, error } = await addressService.list();
      if (error || !data) {
        throw new Error(error ?? 'Unable to load saved addresses');
      }
      return data;
    },
  });

  const invalidate = async () => {
    await qc.invalidateQueries({ queryKey: CUSTOMER_ADDRESSES_QUERY_KEY });
  };

  const createMutation = useMutation({
    mutationFn: async (payload: CustomerAddressPayload) => {
      const { data, error } = await addressService.create(payload);
      if (error || !data) throw new Error(error ?? 'Unable to save address');
      return data;
    },
    onSuccess: invalidate,
  });

  const updateMutation = useMutation({
    mutationFn: async ({
      addressId,
      payload,
    }: {
      addressId: string;
      payload: Partial<CustomerAddressPayload>;
    }) => {
      setMutatingId(addressId);
      const { data, error } = await addressService.update(addressId, payload);
      if (error || !data) throw new Error(error ?? 'Unable to update address');
      return data;
    },
    onSettled: () => setMutatingId(null),
    onSuccess: invalidate,
  });

  const setDefaultMutation = useMutation({
    mutationFn: async (addressId: string) => {
      setMutatingId(addressId);
      const { data, error } = await addressService.setDefault(addressId);
      if (error || !data) {
        throw new Error(error ?? 'Unable to set default address');
      }
      return data;
    },
    onSettled: () => setMutatingId(null),
    onSuccess: invalidate,
  });

  const deleteMutation = useMutation({
    mutationFn: async (addressId: string) => {
      setMutatingId(addressId);
      const { error } = await addressService.remove(addressId);
      if (error) throw new Error(error);
      return addressId;
    },
    onSettled: () => setMutatingId(null),
    onSuccess: invalidate,
  });

  const addresses = query.data ?? [];
  const defaultAddress =
    addresses.find(addr => addr.isDefault) ?? addresses[0] ?? null;

  return {
    addresses,
    defaultAddress,
    isLoading: Boolean(session?.user) && query.isLoading,
    isError: query.isError,
    error: query.error instanceof Error ? query.error.message : null,
    refetch: query.refetch,
    mutatingId,
    isSaving: createMutation.isPending || updateMutation.isPending,
    isSettingDefault: setDefaultMutation.isPending,
    isDeleting: deleteMutation.isPending,
    createAddress: createMutation.mutateAsync,
    updateAddress: updateMutation.mutateAsync,
    setDefaultAddress: setDefaultMutation.mutateAsync,
    deleteAddress: deleteMutation.mutateAsync,
  };
}
