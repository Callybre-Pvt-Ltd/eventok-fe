/**
 * Where to send someone once authentication finishes.
 *
 * The destination travels as a `?next=` query parameter through every hop of the auth
 * flow — login, the switch to signup, the Google round trip and the SSO callback — so
 * a shopper who was sent to sign in from checkout lands back on checkout.
 *
 * It is a query parameter rather than stored state on purpose: it survives full page
 * reloads and the external redirect to Google, it is visible when debugging, and it is
 * read-only (reading it twice is harmless, unlike consuming a stored value).
 */

import { ROUTES } from '@/constants/routes';

export const NEXT_PARAM = 'next';

/** Pages that make no sense as a destination: returning to them would loop. */
const AUTH_PATHS: string[] = [
  ROUTES.LOGIN,
  ROUTES.REGISTER,
  ROUTES.COMPLETE_PROFILE,
  ROUTES.VENDOR_LOGIN,
  ROUTES.FORGOT_PASSWORD,
  ROUTES.SSO_CALLBACK,
  ROUTES.AUTH_CONTINUE,
];

const PLACEHOLDER_ORIGIN = 'https://app.invalid';

/** True for the section root itself and anything below it, but not look-alikes. */
export const isWithin = (pathname: string, section: string) =>
  pathname === section || pathname.startsWith(`${section}/`);

/**
 * Any page of this site may be returned to, so shoppers land exactly where they were.
 * The value is resolved the way a browser would resolve it, so a crafted `?next=`
 * ("//evil.com", "/\\evil.com") cannot bounce someone to another origin.
 */
export function isSafeNextPath(
  path: string | null | undefined,
): path is string {
  if (!path || !path.startsWith('/')) return false;
  try {
    const url = new URL(path, PLACEHOLDER_ORIGIN);
    return (
      url.origin === PLACEHOLDER_ORIGIN &&
      !url.pathname.startsWith('//') &&
      !AUTH_PATHS.some(authPath => isWithin(url.pathname, authPath))
    );
  } catch {
    return false;
  }
}

/** Reads a validated `next` destination out of a location search string. */
export function readNextPath(search: string): string | null {
  const value = new URLSearchParams(search).get(NEXT_PARAM);
  return isSafeNextPath(value) ? value : null;
}

/** Appends `?next=…` to a path, dropping it when the destination is not allowed. */
export function withNextPath(
  path: string,
  next: string | null | undefined,
): string {
  if (!isSafeNextPath(next)) return path;
  const separator = path.includes('?') ? '&' : '?';
  return `${path}${separator}${NEXT_PARAM}=${encodeURIComponent(next)}`;
}
