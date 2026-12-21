import type { AddressType, CustomerAddress } from '@/types';

export function getAddressTypeLabelKey(type: AddressType): string {
  switch (type) {
    case 'WORK':
      return 'customer.addressTypeWork';
    case 'OTHER':
      return 'customer.addressTypeOther';
    default:
      return 'customer.addressTypeHome';
  }
}

export function formatStreetLine(address: CustomerAddress): string {
  return [address.houseFlatNo, address.streetArea]
    .map(part => part?.trim())
    .filter(Boolean)
    .join(', ');
}

export function formatCityStatePin(address: CustomerAddress): string {
  const cityState = [address.city, address.state]
    .map(part => part?.trim())
    .filter(Boolean)
    .join(', ');
  const pin = address.pincode?.trim();
  if (!pin) return cityState;
  return cityState ? `${cityState} - ${pin}` : pin;
}
