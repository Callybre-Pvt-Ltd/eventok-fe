import { useTranslation } from 'react-i18next';
import type { CustomerAddress } from '@/types';
import type {
  OneClickEventDetails,
  UpdateEventDetail,
} from '@/types/one-click-booking';
import type { EventErrors } from '@/utils/one-click-booking/event-details';

export interface ContactFormProps {
  details: OneClickEventDetails;
  errors: EventErrors;
  selectedAddressId: string | null;
  onSelectAddress: (address: CustomerAddress) => void;
  onClearAddress: () => void;
  onUpdate: UpdateEventDetail;
}

export function useContactForm(errors: EventErrors) {
  const { t } = useTranslation();

  return {
    t,
    nameError: errors.contactName && t(errors.contactName),
    phoneError: errors.contactPhone && t(errors.contactPhone),
  };
}
