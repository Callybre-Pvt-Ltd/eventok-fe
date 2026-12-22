import { useTranslation } from 'react-i18next';
import { cleanPincode, stateFromPincode } from '@/utils/locations/pincode';

export interface LocationValues {
  pincode: string;
  city: string;
  state: string;
}

export interface LocationFieldsProps {
  idPrefix: string;
  values: LocationValues;
  /** Ready-to-show messages. */
  errors: Partial<LocationValues>;
  onChange: (field: keyof LocationValues, value: string) => void;
  pincodeOptional?: boolean;
  size?: 'large';
}

export function useLocationFields(onChange: LocationFieldsProps['onChange']) {
  const { t } = useTranslation();

  return {
    t,
    changePincode: (typed: string) => {
      const pincode = cleanPincode(typed);
      onChange('pincode', pincode);
      const state = stateFromPincode(pincode);
      if (state) onChange('state', state);
    },
  };
}
