import { useEffect, useState } from 'react';
import { message } from 'antd';
import { useTranslation } from 'react-i18next';
import { useAddresses } from '@/hooks/addresses/use-addresses';
import { useAuth } from '@/hooks/auth/use-auth';
import { authService } from '@/services/authService';
import type {
  CustomerAddress,
  CustomerAddressPayload,
  UserRole,
} from '@/types';

const ROLE_KEYS: Record<UserRole, string> = {
  super_admin: 'customer.roleSuperAdmin',
  admin: 'customer.roleAdmin',
  vendor: 'customer.roleVendor',
  customer: 'customer.roleCustomer',
};

export function useCustomerProfile() {
  const { t } = useTranslation();
  const { session, refreshSession } = useAuth();
  const user = session?.user;

  const [name, setName] = useState(user?.name ?? '');
  const [editingPhone, setEditingPhone] = useState(false);
  const [pendingPhone, setPendingPhone] = useState(user?.phone ?? '');
  const [isSavingProfile, setIsSavingProfile] = useState(false);

  const [addressModalOpen, setAddressModalOpen] = useState(false);
  const [editingAddress, setEditingAddress] = useState<CustomerAddress | null>(
    null,
  );

  const addressState = useAddresses();

  useEffect(() => {
    if (!user) return;
    setName(user.name || '');
    if (!editingPhone) {
      setPendingPhone(user.phone || '');
    }
  }, [editingPhone, user]);

  const hasVendorAccount = Boolean(user?.vendorId);

  const isPhoneVerified = Boolean(user?.phone && user?.phoneVerified);

  const handleSaveProfile = async () => {
    const cleanName = name.trim();
    if (!cleanName) {
      message.error(t('customer.fullNameRequired'));
      return;
    }
    setIsSavingProfile(true);
    try {
      const res = await authService.updateMe({
        full_name: cleanName,
      });
      if (res.error) {
        message.error(res.error);
        return;
      }
      await refreshSession();
      message.success(t('customer.profileUpdated'));
    } finally {
      setIsSavingProfile(false);
    }
  };

  const startPhoneEdit = () => {
    setPendingPhone(user?.phone ?? '');
    setEditingPhone(true);
  };

  const cancelPhoneEdit = () => {
    setPendingPhone(user?.phone ?? '');
    setEditingPhone(false);
  };

  const handlePhoneVerified = async () => {
    await refreshSession();
    setEditingPhone(false);
    message.success(t('customer.phoneVerifiedSuccess'));
  };

  const handlePhoneSavedPending = async () => {
    await refreshSession();
    setEditingPhone(false);
    message.success(t('customer.phoneSavedPendingSuccess'));
  };

  const openAddAddress = () => {
    setEditingAddress(null);
    setAddressModalOpen(true);
  };

  const openEditAddress = (address: CustomerAddress) => {
    setEditingAddress(address);
    setAddressModalOpen(true);
  };

  const closeAddressModal = () => {
    setAddressModalOpen(false);
    setEditingAddress(null);
  };

  const handleSaveAddress = async (payload: CustomerAddressPayload) => {
    try {
      if (editingAddress) {
        await addressState.updateAddress({
          addressId: editingAddress.id,
          payload,
        });
        message.success(t('customer.addressUpdated'));
      } else {
        await addressState.createAddress(payload);
        message.success(t('customer.addressSaved'));
      }
      closeAddressModal();
    } catch (err) {
      message.error(err instanceof Error ? err.message : t('common.error'));
    }
  };

  const handleSetDefaultAddress = async (addressId: string) => {
    try {
      await addressState.setDefaultAddress(addressId);
      message.success(t('customer.addressDefaultUpdated'));
    } catch (err) {
      message.error(err instanceof Error ? err.message : t('common.error'));
    }
  };

  const handleDeleteAddress = async (addressId: string) => {
    try {
      await addressState.deleteAddress(addressId);
      message.success(t('customer.addressDeleted'));
    } catch (err) {
      message.error(err instanceof Error ? err.message : t('common.error'));
    }
  };

  return {
    user,
    name,
    setName,
    isPhoneVerified,
    editingPhone,
    pendingPhone,
    setPendingPhone,
    startPhoneEdit,
    cancelPhoneEdit,
    handlePhoneVerified,
    handlePhoneSavedPending,
    isSavingProfile,
    handleSaveProfile,
    hasVendorAccount,
    roleLabel: t(ROLE_KEYS[user?.role ?? 'customer']),
    addresses: addressState.addresses,
    addressesLoading: addressState.isLoading,
    addressesError: addressState.isError ? addressState.error : null,
    refetchAddresses: addressState.refetch,
    mutatingAddressId: addressState.mutatingId,
    isSavingAddress: addressState.isSaving,
    addressModalOpen,
    editingAddress,
    openAddAddress,
    openEditAddress,
    closeAddressModal,
    handleSaveAddress,
    handleSetDefaultAddress,
    handleDeleteAddress,
  };
}
