import dayjs from 'dayjs';
import { PACKAGE_EVENTS } from '@/constants/one-click-booking';
import type { SmartPackage } from '@/types';
import type { OneClickEventDetails } from '@/types/one-click-booking';

const CITY_KEY = 'eventok_city';

const readStoredCity = (): string => {
  try {
    return window.localStorage.getItem(CITY_KEY) ?? '';
  } catch {
    return '';
  }
};

/** The next event starts with the same city already chosen. */
export const rememberCity = (city: string): void => {
  try {
    window.localStorage.setItem(CITY_KEY, city);
  } catch {
    // Storage can be blocked. The customer then picks the city again next time.
  }
};

export const emptyEventDetails = (): OneClickEventDetails => ({
  eventType: '',
  eventDate: '',
  eventTime: '',
  location: readStoredCity(),
  venueAddress: '',
  pincode: '',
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
  | 'location'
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
  if (!details.location.trim()) errors.location = 'planner.needCity';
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
