import { Skeleton } from 'antd';
import { Plus } from 'lucide-react';
import { useTranslation } from 'react-i18next';
import { useTheme } from '@/theme';
import type { CustomerAddress } from '@/types';
import { AddressCard } from '../address-card';
import { AddressFormModal } from '../address-form-modal';
import { useAddressSelectorState } from './helper';
import {
  AddAddressBtn,
  CardsGrid,
  EmptyBox,
  EmptyCopy,
  ErrorBox,
  SelectorHeader,
  SelectorSubtitle,
  SelectorTitle,
  SelectorWrap,
  TitleGroup,
} from './styled';

interface AddressSelectorProps {
  selectedAddressId: string | null;
  compact?: boolean;
  /** True when the form already holds a typed venue or city, so no address is auto-applied. */
  hasTypedAddress?: boolean;
  prefillDefaults?: {
    fullName?: string;
    mobileNumber?: string;
    city?: string;
    pincode?: string;
  };
  onSelectAddress: (address: CustomerAddress) => void;
  onClearAddress?: () => void;
}

export function AddressSelector({
  selectedAddressId,
  compact = false,
  hasTypedAddress = false,
  prefillDefaults,
  onSelectAddress,
  onClearAddress,
}: AddressSelectorProps) {
  const { palette } = useTheme();
  const { t } = useTranslation();

  const {
    isSignedIn,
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
  } = useAddressSelectorState({
    selectedAddressId,
    hasTypedAddress,
    onSelectAddress,
    onClearAddress,
  });

  if (!isSignedIn) return null;

  return (
    <SelectorWrap $palette={palette}>
      <SelectorHeader>
        <TitleGroup>
          <SelectorTitle $palette={palette}>
            {t('customer.selectVenueAddress')}
          </SelectorTitle>
          <SelectorSubtitle $palette={palette}>
            {t('customer.changeOrAddAddressHint')}
          </SelectorSubtitle>
        </TitleGroup>

        <AddAddressBtn
          type="default"
          icon={<Plus size={16} />}
          onClick={openAdd}
        >
          {t('customer.addNewAddress')}
        </AddAddressBtn>
      </SelectorHeader>

      {isLoading ? (
        <Skeleton active paragraph={{ rows: 2 }} />
      ) : isError ? (
        <ErrorBox $palette={palette}>
          <span>{error ?? t('common.error')}</span>
          <AddAddressBtn size="middle" onClick={() => refetch()}>
            {t('common.retry')}
          </AddAddressBtn>
        </ErrorBox>
      ) : addresses.length === 0 ? (
        <EmptyBox $palette={palette}>
          <EmptyCopy $palette={palette}>
            {t('customer.noAddressesDesc')}
          </EmptyCopy>
          <AddAddressBtn
            type="primary"
            icon={<Plus size={16} />}
            onClick={openAdd}
          >
            {t('customer.addNewAddress')}
          </AddAddressBtn>
        </EmptyBox>
      ) : (
        <CardsGrid $compact={compact}>
          {addresses.map(address => (
            <AddressCard
              key={address.id}
              address={address}
              selectable
              selected={address.id === selectedAddressId}
              busy={mutatingId === address.id}
              onSelect={onSelectAddress}
              onEdit={openEdit}
              onSetDefault={handleSetDefault}
              onDelete={handleDelete}
            />
          ))}
        </CardsGrid>
      )}

      <AddressFormModal
        open={modalOpen}
        address={editing}
        saving={isSaving}
        prefillDefaults={prefillDefaults}
        onCancel={closeModal}
        onSubmit={handleSave}
      />
    </SelectorWrap>
  );
}
