import { Popconfirm } from 'antd';
import {
  Briefcase,
  CheckCircle2,
  Home,
  MapPin,
  Pencil,
  Star,
  Trash2,
} from 'lucide-react';
import { useTranslation } from 'react-i18next';
import { useTheme } from '@/theme';
import type { CustomerAddress } from '@/types';
import {
  formatCityStatePin,
  formatStreetLine,
  getAddressTypeLabelKey,
} from './helper';
import {
  ActionBtn,
  ActionRow,
  AddressLine,
  BadgesGroup,
  CardFrame,
  DefaultBadge,
  LandmarkLine,
  RecipientBlock,
  RecipientHeader,
  RecipientName,
  RecipientPhone,
  SecondaryActions,
  SelectAddressBtn,
  SelectedIndicator,
  TopRow,
  TypeChip,
} from './styled';

interface AddressCardProps {
  address: CustomerAddress;
  selected?: boolean;
  selectable?: boolean;
  busy?: boolean;
  onSelect?: (address: CustomerAddress) => void;
  onEdit?: (address: CustomerAddress) => void;
  onDelete?: (addressId: string) => void;
  onSetDefault?: (addressId: string) => void;
}

const renderTypeIcon = (type: CustomerAddress['addressType']) => {
  if (type === 'WORK') return <Briefcase size={13} aria-hidden="true" />;
  if (type === 'OTHER') return <MapPin size={13} aria-hidden="true" />;
  return <Home size={13} aria-hidden="true" />;
};

export function AddressCard({
  address,
  selected = false,
  selectable = false,
  busy = false,
  onSelect,
  onEdit,
  onDelete,
  onSetDefault,
}: AddressCardProps) {
  const { palette } = useTheme();
  const { t } = useTranslation();

  const stopClick = (e: React.MouseEvent) => e.stopPropagation();

  return (
    <CardFrame
      $palette={palette}
      $selected={selected}
      $selectable={selectable}
      onClick={selectable ? () => onSelect?.(address) : undefined}
      role={selectable ? 'button' : undefined}
      tabIndex={selectable ? 0 : undefined}
      onKeyDown={
        selectable
          ? e => {
              if (e.key === 'Enter' || e.key === ' ') {
                e.preventDefault();
                onSelect?.(address);
              }
            }
          : undefined
      }
    >
      <RecipientBlock>
        <TopRow>
          <BadgesGroup>
            <TypeChip $palette={palette}>
              {renderTypeIcon(address.addressType)}
              {t(getAddressTypeLabelKey(address.addressType))}
            </TypeChip>
            {address.isDefault && (
              <DefaultBadge $palette={palette}>
                <Star size={11} aria-hidden="true" />
                {t('customer.defaultBadge')}
              </DefaultBadge>
            )}
          </BadgesGroup>
          {selectable && selected && (
            <SelectedIndicator $palette={palette}>
              <CheckCircle2 size={15} aria-hidden="true" />
              {t('customer.selectedAddressBadge')}
            </SelectedIndicator>
          )}
        </TopRow>

        <RecipientHeader>
          <RecipientName $palette={palette}>{address.fullName}</RecipientName>
          <RecipientPhone $palette={palette}>
            {address.mobileNumber}
          </RecipientPhone>
        </RecipientHeader>

        <AddressLine $palette={palette}>
          {formatStreetLine(address)}
        </AddressLine>
        {address.landmark && (
          <LandmarkLine $palette={palette}>{address.landmark}</LandmarkLine>
        )}
        <AddressLine $palette={palette}>
          {formatCityStatePin(address)}
        </AddressLine>
      </RecipientBlock>

      <ActionRow $palette={palette} onClick={stopClick}>
        {selectable && !selected && onSelect && (
          <SelectAddressBtn
            type="primary"
            onClick={() => onSelect(address)}
            disabled={busy}
          >
            {t('customer.selectThisAddress')}
          </SelectAddressBtn>
        )}

        <SecondaryActions>
          {onEdit && (
            <ActionBtn
              type="default"
              icon={<Pencil size={14} />}
              onClick={() => onEdit(address)}
              disabled={busy}
            >
              {t('customer.editAddress')}
            </ActionBtn>
          )}

          {!address.isDefault && onSetDefault && (
            <ActionBtn
              type="default"
              icon={<Star size={14} />}
              loading={busy}
              onClick={() => onSetDefault(address.id)}
            >
              {t('customer.setDefaultAddress')}
            </ActionBtn>
          )}

          {onDelete && (
            <Popconfirm
              title={t('customer.deleteAddressConfirmTitle')}
              description={t('customer.deleteAddressConfirmBody')}
              okText={t('customer.deleteAddress')}
              cancelText={t('common.cancel')}
              okButtonProps={{ danger: true }}
              onConfirm={() => onDelete(address.id)}
            >
              <ActionBtn
                danger
                type="default"
                icon={<Trash2 size={14} />}
                loading={busy}
              >
                {t('customer.deleteAddress')}
              </ActionBtn>
            </Popconfirm>
          )}
        </SecondaryActions>
      </ActionRow>
    </CardFrame>
  );
}
