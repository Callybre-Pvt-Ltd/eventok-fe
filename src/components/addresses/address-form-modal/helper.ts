import type {
  AddressType,
  CustomerAddress,
  CustomerAddressPayload,
} from '@/types';

export interface AddressFormValues {
  fullName: string;
  mobileNumber: string;
  houseFlatNo: string;
  streetArea: string;
  landmark?: string;
  city: string;
  state: string;
  pincode: string;
  addressType: AddressType;
  isDefault: boolean;
}

export const MOBILE_PATTERN = /^\+?[0-9\s-]{10,16}$/;
export const PINCODE_PATTERN = /^[A-Za-z0-9][A-Za-z0-9 -]{2,18}[A-Za-z0-9]$/;

export function getInitialAddressValues(
  address?: CustomerAddress | null,
  defaults?: {
    fullName?: string;
    mobileNumber?: string;
    city?: string;
    pincode?: string;
  },
): AddressFormValues {
  if (address) {
    return {
      fullName: address.fullName,
      mobileNumber: address.mobileNumber,
      houseFlatNo: address.houseFlatNo,
      streetArea: address.streetArea,
      landmark: address.landmark ?? '',
      city: address.city,
      state: address.state,
      pincode: address.pincode,
      addressType: address.addressType,
      isDefault: address.isDefault,
    };
  }
  return {
    fullName: defaults?.fullName ?? '',
    mobileNumber: defaults?.mobileNumber ?? '',
    houseFlatNo: '',
    streetArea: '',
    landmark: '',
    city: defaults?.city ?? '',
    state: '',
    pincode: defaults?.pincode ?? '',
    addressType: 'HOME',
    isDefault: true,
  };
}

export function normalizeFormToPayload(
  values: AddressFormValues,
): CustomerAddressPayload {
  return {
    fullName: values.fullName.trim(),
    mobileNumber: values.mobileNumber.replace(/[\s-]+/g, '').trim(),
    houseFlatNo: values.houseFlatNo.trim(),
    streetArea: values.streetArea.trim(),
    landmark: values.landmark?.trim() || null,
    city: values.city.trim(),
    state: values.state.trim(),
    pincode: values.pincode.trim(),
    addressType: values.addressType,
    isDefault: Boolean(values.isDefault),
  };
}
