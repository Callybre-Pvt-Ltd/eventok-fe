import { ApiError, apiRequest } from '@/api/client';
import type {
  AddressSnapshot,
  AddressType,
  CustomerAddress,
  CustomerAddressPayload,
  ServiceResponse,
} from '@/types';

interface BackendAddress {
  id: string;
  user_id: string;
  full_name: string;
  mobile_number: string;
  house_flat_no: string;
  street_area: string;
  landmark?: string | null;
  city: string;
  state: string;
  pincode: string;
  address_type: AddressType;
  is_default: boolean;
  created_at: string;
  updated_at: string;
}

const VALID_TYPES: AddressType[] = ['HOME', 'WORK', 'OTHER'];

const normalizeType = (value: unknown): AddressType => {
  const upper = typeof value === 'string' ? value.toUpperCase() : '';
  return VALID_TYPES.includes(upper as AddressType)
    ? (upper as AddressType)
    : 'HOME';
};

export const normalizeAddress = (raw: BackendAddress): CustomerAddress => ({
  id: raw.id,
  userId: raw.user_id,
  fullName: raw.full_name,
  mobileNumber: raw.mobile_number,
  houseFlatNo: raw.house_flat_no,
  streetArea: raw.street_area,
  landmark: raw.landmark ?? null,
  city: raw.city,
  state: raw.state,
  pincode: raw.pincode,
  addressType: normalizeType(raw.address_type),
  isDefault: Boolean(raw.is_default),
  createdAt: raw.created_at,
  updatedAt: raw.updated_at,
});

export const normalizeAddressSnapshot = (
  raw: unknown,
): AddressSnapshot | null => {
  if (!raw || typeof raw !== 'object') return null;
  const obj = raw as Record<string, unknown>;
  const str = (key: string, camel?: string): string => {
    const val = obj[key] ?? (camel ? obj[camel] : undefined);
    return typeof val === 'string' ? val.trim() : '';
  };
  const houseFlatNo = str('house_flat_no', 'houseFlatNo');
  const streetArea = str('street_area', 'streetArea');
  const city = str('city');
  const state = str('state');
  const pincode = str('pincode');
  const fullName = str('full_name', 'fullName');
  const mobileNumber = str('mobile_number', 'mobileNumber');
  const landmark = str('landmark') || null;
  const formattedAddress =
    str('formatted_address', 'formattedAddress') ||
    formatAddressSummary({
      houseFlatNo,
      streetArea,
      landmark,
      city,
      state,
      pincode,
    });
  if (!houseFlatNo && !streetArea && !city && !formattedAddress) return null;
  return {
    addressId: str('address_id', 'addressId') || null,
    fullName,
    mobileNumber,
    houseFlatNo,
    streetArea,
    landmark,
    city,
    state,
    pincode,
    addressType: str('address_type', 'addressType') || null,
    formattedAddress,
  };
};

export const formatAddressSummary = (addr: {
  houseFlatNo?: string | null;
  streetArea?: string | null;
  landmark?: string | null;
  city?: string | null;
  state?: string | null;
  pincode?: string | null;
}): string => {
  const main = [
    addr.houseFlatNo,
    addr.streetArea,
    addr.landmark,
    addr.city,
    addr.state,
  ]
    .map(p => (p ? p.trim() : ''))
    .filter(Boolean)
    .join(', ');
  const pin = addr.pincode?.trim();
  if (!pin) return main;
  return main ? `${main} - ${pin}` : pin;
};

export const toBackendAddressPayload = (payload: CustomerAddressPayload) => ({
  full_name: payload.fullName.trim(),
  mobile_number: payload.mobileNumber.trim(),
  house_flat_no: payload.houseFlatNo.trim(),
  street_area: payload.streetArea.trim(),
  landmark: payload.landmark?.trim() || null,
  city: payload.city.trim(),
  state: payload.state.trim(),
  pincode: payload.pincode.trim(),
  address_type: payload.addressType,
  is_default: Boolean(payload.isDefault),
});

export const toBackendAddressUpdatePayload = (
  payload: Partial<CustomerAddressPayload>,
) => {
  const body: Record<string, unknown> = {};
  if (payload.fullName !== undefined) body.full_name = payload.fullName.trim();
  if (payload.mobileNumber !== undefined)
    body.mobile_number = payload.mobileNumber.trim();
  if (payload.houseFlatNo !== undefined)
    body.house_flat_no = payload.houseFlatNo.trim();
  if (payload.streetArea !== undefined)
    body.street_area = payload.streetArea.trim();
  if (payload.landmark !== undefined)
    body.landmark = payload.landmark?.trim() || null;
  if (payload.city !== undefined) body.city = payload.city.trim();
  if (payload.state !== undefined) body.state = payload.state.trim();
  if (payload.pincode !== undefined) body.pincode = payload.pincode.trim();
  if (payload.addressType !== undefined)
    body.address_type = payload.addressType;
  if (payload.isDefault !== undefined) body.is_default = payload.isDefault;
  return body;
};

export interface BackendAddressSnapshotPayload {
  address_id?: string | null;
  full_name: string;
  mobile_number: string;
  house_flat_no: string;
  street_area: string;
  landmark?: string | null;
  city: string;
  state: string;
  pincode: string;
  address_type?: AddressType;
  formatted_address?: string | null;
}

export const toBackendSnapshotFromAddress = (
  address: CustomerAddress,
): BackendAddressSnapshotPayload => ({
  address_id: address.id,
  full_name: address.fullName,
  mobile_number: address.mobileNumber,
  house_flat_no: address.houseFlatNo,
  street_area: address.streetArea,
  landmark: address.landmark ?? null,
  city: address.city,
  state: address.state,
  pincode: address.pincode,
  address_type: address.addressType,
  formatted_address: formatAddressSummary(address),
});

export const formatVenueStreetFromAddress = (
  address: CustomerAddress,
): string =>
  [address.houseFlatNo, address.streetArea, address.landmark]
    .map(p => (p ? p.trim() : ''))
    .filter(Boolean)
    .join(', ');

/**
 * Resolves `address_id` vs `address_snapshot` when submitting a booking.
 * If the user kept their chosen saved address fields unchanged, submits `address_id`
 * so the backend captures the canonical row snapshot; if edited inline, submits an
 * updated snapshot reflecting their on-screen values.
 */
export const buildBookingAddressPayload = (
  selectedAddress: CustomerAddress | null,
  overrides?: {
    fullName?: string;
    mobileNumber?: string;
    venueAddress?: string;
    city?: string;
    state?: string;
    pincode?: string;
  },
): {
  address_id: string | null;
  address_snapshot: BackendAddressSnapshotPayload | null;
} => {
  if (!selectedAddress) {
    return { address_id: null, address_snapshot: null };
  }
  const origVenue = formatVenueStreetFromAddress(selectedAddress);
  const nextVenue = overrides?.venueAddress?.trim();
  const nextCity = overrides?.city?.trim();
  const nextState = overrides?.state?.trim();
  const nextPin = overrides?.pincode?.trim();
  const nextName = overrides?.fullName?.trim();
  const nextPhone = overrides?.mobileNumber?.trim();

  const matchesSaved =
    (!nextVenue || nextVenue === origVenue) &&
    (!nextCity || nextCity === selectedAddress.city) &&
    (!nextState || nextState === selectedAddress.state) &&
    (!nextPin || nextPin === selectedAddress.pincode) &&
    (!nextName || nextName === selectedAddress.fullName) &&
    (!nextPhone || nextPhone === selectedAddress.mobileNumber);

  if (matchesSaved) {
    return { address_id: selectedAddress.id, address_snapshot: null };
  }

  return {
    address_id: null,
    address_snapshot: {
      address_id: null,
      full_name: nextName || selectedAddress.fullName,
      mobile_number: nextPhone || selectedAddress.mobileNumber,
      house_flat_no: nextVenue || selectedAddress.houseFlatNo,
      street_area:
        nextVenue && nextVenue !== origVenue
          ? selectedAddress.city
          : selectedAddress.streetArea,
      landmark:
        nextVenue && nextVenue !== origVenue
          ? null
          : selectedAddress.landmark ?? null,
      city: nextCity || selectedAddress.city,
      state: nextState || selectedAddress.state,
      pincode: nextPin || selectedAddress.pincode,
      address_type: selectedAddress.addressType,
      formatted_address: formatAddressSummary({
        houseFlatNo: nextVenue || origVenue,
        streetArea: undefined,
        landmark: undefined,
        city: nextCity || selectedAddress.city,
        state: nextState || selectedAddress.state,
        pincode: nextPin || selectedAddress.pincode,
      }),
    },
  };
};

export const addressService = {
  async list(): Promise<ServiceResponse<CustomerAddress[]>> {
    try {
      const items = await apiRequest<BackendAddress[]>('/users/me/addresses');
      return { data: items.map(normalizeAddress), error: null };
    } catch (err) {
      return {
        data: null,
        error:
          err instanceof ApiError ? err.message : 'Unable to load addresses',
      };
    }
  },

  async create(
    payload: CustomerAddressPayload,
  ): Promise<ServiceResponse<CustomerAddress>> {
    try {
      const created = await apiRequest<BackendAddress>('/users/me/addresses', {
        method: 'POST',
        body: toBackendAddressPayload(payload),
      });
      return { data: normalizeAddress(created), error: null };
    } catch (err) {
      return {
        data: null,
        error: err instanceof ApiError ? err.message : 'Unable to save address',
      };
    }
  },

  async update(
    addressId: string,
    payload: Partial<CustomerAddressPayload>,
  ): Promise<ServiceResponse<CustomerAddress>> {
    try {
      const updated = await apiRequest<BackendAddress>(
        `/users/me/addresses/${addressId}`,
        {
          method: 'PATCH',
          body: toBackendAddressUpdatePayload(payload),
        },
      );
      return { data: normalizeAddress(updated), error: null };
    } catch (err) {
      return {
        data: null,
        error:
          err instanceof ApiError ? err.message : 'Unable to update address',
      };
    }
  },

  async setDefault(
    addressId: string,
  ): Promise<ServiceResponse<CustomerAddress>> {
    try {
      const updated = await apiRequest<BackendAddress>(
        `/users/me/addresses/${addressId}/default`,
        { method: 'POST' },
      );
      return { data: normalizeAddress(updated), error: null };
    } catch (err) {
      return {
        data: null,
        error:
          err instanceof ApiError
            ? err.message
            : 'Unable to update default address',
      };
    }
  },

  async remove(addressId: string): Promise<ServiceResponse<null>> {
    try {
      await apiRequest<null>(`/users/me/addresses/${addressId}`, {
        method: 'DELETE',
      });
      return { data: null, error: null };
    } catch (err) {
      return {
        data: null,
        error:
          err instanceof ApiError ? err.message : 'Unable to delete address',
      };
    }
  },
};
