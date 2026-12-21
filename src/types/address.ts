export type AddressType = 'HOME' | 'WORK' | 'OTHER';

export interface CustomerAddress {
  id: string;
  userId: string;
  fullName: string;
  mobileNumber: string;
  houseFlatNo: string;
  streetArea: string;
  landmark?: string | null;
  city: string;
  state: string;
  pincode: string;
  addressType: AddressType;
  isDefault: boolean;
  createdAt: string;
  updatedAt: string;
}

export interface AddressSnapshot {
  addressId?: string | null;
  fullName: string;
  mobileNumber: string;
  houseFlatNo: string;
  streetArea: string;
  landmark?: string | null;
  city: string;
  state: string;
  pincode: string;
  addressType?: AddressType | string | null;
  formattedAddress?: string | null;
}

export interface CustomerAddressPayload {
  fullName: string;
  mobileNumber: string;
  houseFlatNo: string;
  streetArea: string;
  landmark?: string | null;
  city: string;
  state: string;
  pincode: string;
  addressType: AddressType;
  isDefault?: boolean;
}
