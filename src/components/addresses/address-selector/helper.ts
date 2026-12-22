import { useEffect, useRef, useState } from 'react';
import { message } from 'antd';
import { useTranslation } from 'react-i18next';
import { useAddresses } from '@/hooks/addresses/use-addresses';
import { useAuth } from '@/hooks/auth/use-auth';
import type { CustomerAddress, CustomerAddressPayload } from '@/types';

export function useAddressSelectorState({
  selectedAddressId,
  hasTypedAddress,
  onSelectAddress,
  onClearAddress,
}: {
  selectedAddressId: string | null;
  hasTypedAddress: boolean;
  onSelectAddress: (address: CustomerAddress) => void;
  onClearAddress?: () => void;
}) {
  const { session } = useAuth();
  const { t } = useTranslation();
  const {
    addresses,
    defaultAddress,
    isLoading,
    isError,
    error,
    refetch,
    mutatingId,
    isSaving,
    createAddress,
    updateAddress,
    setDefaultAddress,
    deleteAddress,
  } = useAddresses();

  const [modalOpen, setModalOpen] = useState(false);
  const [editing, setEditing] = useState<CustomerAddress | null>(null);
  const autoAppliedRef = useRef(false);

  // Auto-select the default saved address once on load, or recover if selected was deleted.
  useEffect(() => {
    if (!session?.user || isLoading) return;
    if (addresses.length === 0) {
      if (selectedAddressId) onClearAddress?.();
      return;
    }
    const stillPresent = selectedAddressId
      ? addresses.find(a => a.id === selectedAddressId)
      : undefined;
    // Never replace a venue or city the customer has already typed.
    if (!selectedAddressId && hasTypedAddress) {
      autoAppliedRef.current = true;
      return;
    }
    if (!stillPresent && (!autoAppliedRef.current || selectedAddressId)) {
      const target = defaultAddress ?? addresses[0];
      if (target) {
        autoAppliedRef.current = true;
        onSelectAddress(target);
      }
    }
  }, [
    session?.user,
    isLoading,
    addresses,
    defaultAddress,
    selectedAddressId,
    hasTypedAddress,
    onSelectAddress,
    onClearAddress,
  ]);

  const openAdd = () => {
    setEditing(null);
    setModalOpen(true);
  };

  const openEdit = (address: CustomerAddress) => {
    setEditing(address);
    setModalOpen(true);
  };

  const closeModal = () => {
    setModalOpen(false);
    setEditing(null);
  };

  const handleSave = async (payload: CustomerAddressPayload) => {
    try {
      if (editing) {
        const updated = await updateAddress({
          addressId: editing.id,
          payload,
        });
        message.success(t('customer.addressUpdated'));
        onSelectAddress(updated);
      } else {
        const created = await createAddress(payload);
        message.success(t('customer.addressSaved'));
        onSelectAddress(created);
      }
      closeModal();
    } catch (err) {
      message.error(err instanceof Error ? err.message : t('common.error'));
    }
  };

  const handleSetDefault = async (addressId: string) => {
    try {
      const updated = await setDefaultAddress(addressId);
      message.success(t('customer.addressDefaultUpdated'));
      onSelectAddress(updated);
    } catch (err) {
      message.error(err instanceof Error ? err.message : t('common.error'));
    }
  };

  const handleDelete = async (addressId: string) => {
    try {
      await deleteAddress(addressId);
      message.success(t('customer.addressDeleted'));
    } catch (err) {
      message.error(err instanceof Error ? err.message : t('common.error'));
    }
  };

  return {
    isSignedIn: Boolean(session?.user),
    addresses,
    isLoading,
    isError,
    error,
    refetch,
    mutatingId,
    isSaving,
    modalOpen,
    editing,
    openAdd,
    openEdit,
    closeModal,
    handleSave,
    handleSetDefault,
    handleDelete,
  };
}
