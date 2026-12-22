import dayjs from 'dayjs';
import { PACKAGE_EVENTS } from '@/constants/one-click-booking';
import type { SmartPackage } from '@/types';
import type { OneClickEventDetails } from '@/types/one-click-booking';

const PLACE_KEY = 'eventok_event_place';

type Place = Pick<OneClickEventDetails, 'city' | 'state' | 'pincode'>;

const readStoredPlace = (): Place => {
  const place: Place = { city: '', state: '', pincode: '' };
  try {
    return {
      ...place,
      ...JSON.parse(window.localStorage.getItem(PLACE_KEY) ?? '{}'),
    };
  } catch {
    return place;
  }
};

/** The next event starts with the same place already filled in. */
export const rememberPlace = ({ city, state, pincode }: Place): void => {
  try {
    window.localStorage.setItem(
      PLACE_KEY,
      JSON.stringify({ city, state, pincode }),
    );
  } catch {
    // Storage can be blocked. The customer then types the place again next time.
  }
};

export const emptyEventDetails = (): OneClickEventDetails => ({
  eventType: '',
  eventDate: '',
  eventTime: '',
  ...readStoredPlace(),
  venueAddress: '',
  guestCount: null,
  budget: null,
  requirements: '',
  contactName: '',
  contactPhone: '',
  contactEmail: '',
});

export type EventField =
  | 'eventType'
  | 'eventDate'
  | 'city'
  | 'state'
  | 'contactName'
  | 'contactPhone';

/** Translation key of the problem with each field. */
export type EventErrors = Partial<Record<EventField, string>>;

/** First step: what a vendor needs to know before saying whether they are free. */
export const eventErrors = (details: OneClickEventDetails): EventErrors => {
  const errors: EventErrors = {};
  if (!details.eventType) errors.eventType = 'planner.needEventType';
  if (details.eventDate < dayjs().format('YYYY-MM-DD')) {
    errors.eventDate = 'planner.needDate';
  }
  if (!details.city.trim()) errors.city = 'storefront.checkoutCityRequired';
  if (!details.state) errors.state = 'storefront.checkoutStateRequired';
  return errors;
};

/** Last step: who the vendor should talk to. */
export const contactErrors = (details: OneClickEventDetails): EventErrors => {
  const errors: EventErrors = {};
  if (!details.contactName.trim()) errors.contactName = 'planner.needName';
  if (details.contactPhone.replace(/\D/g, '').length < 10) {
    errors.contactPhone = 'planner.needPhone';
  }
  return errors;
};

export const isClean = (errors: EventErrors): boolean =>
  Object.values(errors).every(problem => !problem);

export const packageSuitsEvent = (
  pkg: SmartPackage,
  eventType: string,
): boolean =>
  pkg.tier === 'vendor_bundle' ||
  (PACKAGE_EVENTS[pkg.event_type] ?? [pkg.event_type]).includes(eventType);
