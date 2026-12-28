import { INDIA_STATES } from '@/constants/india-states';

export const PINCODE_PATTERN = /^[1-9]\d{5}$/;

const PREFIXES = Object.entries(INDIA_STATES)
  .flatMap(([state, codes]) =>
    codes
      .split(' ')
      .filter(Boolean)
      .map(prefix => ({ prefix, state })),
  )
  .sort((a, b) => b.prefix.length - a.prefix.length);

/** Keeps the six digits of whatever was typed or pasted. */
export const cleanPincode = (typed: string): string =>
  typed.replace(/\D/g, '').slice(0, 6);

/** The state of a complete PIN code, when that PIN code belongs to one state only. */
export const stateFromPincode = (pincode: string): string | undefined =>
  PINCODE_PATTERN.test(pincode)
    ? PREFIXES.find(({ prefix }) => pincode.startsWith(prefix))?.state
    : undefined;

/** "Jaipur, Rajasthan" */
export const placeLabel = (city: string, state: string): string =>
  [city.trim(), state].filter(Boolean).join(', ');
