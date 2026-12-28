import { ROUTES } from '@/constants/routes';
import type { User, UserRole } from '@/types';
import { isSafeNextPath, isWithin } from '@/utils/auth/auth-return';

const AUTH_INTENT_KEY = 'eventok_auth_intent';
const PROFILE_DRAFT_KEY = 'eventok_pending_profile_draft';

const PHONE_INPUT_REGEX = /^\+?[0-9]{10,15}$/;

export function normalizeIndianOrE164Phone(raw: string): string {
  const cleaned = raw.replace(/[\s()-]/g, '');
  if (/^[0-9]{10}$/.test(cleaned)) return `+91${cleaned}`;
  return cleaned;
}

export function isValidPhoneInput(raw: string): boolean {
  const cleaned = raw.replace(/[\s()-]/g, '');
  return PHONE_INPUT_REGEX.test(cleaned);
}

/** True when a customer or customer-vendor has not yet stored their mobile number in EventOk's database. */
export function needsMobileCollection(
  user: Pick<User, 'role' | 'phone'> | null | undefined,
): boolean {
  if (!user) return false;
  if (user.role === 'admin' || user.role === 'super_admin') return false;
  return !user.phone?.trim();
}

/** True when a customer or customer-vendor has not yet SMS-OTP-verified their mobile number. */
export function needsPhoneVerification(
  user: Pick<User, 'role' | 'phone' | 'phoneVerified'> | null | undefined,
): boolean {
  if (!user) return false;
  if (user.role === 'admin' || user.role === 'super_admin') return false;
  return !user.phone?.trim() || !user.phoneVerified;
}

export type AuthIntent = 'vendor' | 'customer';

export interface PendingProfileDraft {
  phone?: string;
  fullName?: string;
}

export function setAuthIntent(intent: AuthIntent) {
  sessionStorage.setItem(AUTH_INTENT_KEY, intent);
}

export function peekAuthIntent(): AuthIntent | null {
  const value = sessionStorage.getItem(AUTH_INTENT_KEY);
  if (value === 'vendor' || value === 'customer') return value;
  return null;
}

export function consumeAuthIntent(): AuthIntent | null {
  const value = peekAuthIntent();
  sessionStorage.removeItem(AUTH_INTENT_KEY);
  return value;
}

export function setPendingProfileDraft(draft: PendingProfileDraft | null) {
  const phone = draft?.phone?.trim() || undefined;
  const fullName = draft?.fullName?.trim() || undefined;
  if (!phone && !fullName) {
    sessionStorage.removeItem(PROFILE_DRAFT_KEY);
    return;
  }
  sessionStorage.setItem(
    PROFILE_DRAFT_KEY,
    JSON.stringify({ phone, fullName }),
  );
}

export function consumePendingProfileDraft(): PendingProfileDraft | null {
  const raw = sessionStorage.getItem(PROFILE_DRAFT_KEY);
  if (!raw) return null;
  sessionStorage.removeItem(PROFILE_DRAFT_KEY);
  try {
    const parsed = JSON.parse(raw) as Partial<PendingProfileDraft>;
    const phone =
      typeof parsed.phone === 'string' && parsed.phone.trim()
        ? parsed.phone.trim()
        : undefined;
    const fullName =
      typeof parsed.fullName === 'string' && parsed.fullName.trim()
        ? parsed.fullName.trim()
        : undefined;
    if (phone || fullName) return { phone, fullName };
  } catch {
    // Ignore malformed draft
  }
  return null;
}

export function clearAuthStorage() {
  sessionStorage.removeItem(AUTH_INTENT_KEY);
  sessionStorage.removeItem(PROFILE_DRAFT_KEY);
}

export function getPostAuthPath(
  role: UserRole,
  _vendorStatus?: string,
): string {
  if (role === 'admin' || role === 'super_admin') return ROUTES.ADMIN_DASHBOARD;
  if (role === 'vendor') {
    return ROUTES.VENDOR_DASHBOARD;
  }
  // Shoppers have no portal: signing in is only there to hold their cart and bookings,
  // so they land back on the storefront the way they would on any shop.
  return ROUTES.HOME;
}

/** Deep-link back to where auth interrupted them, when that destination is safe for their role. */
export function getSafeReturnPath(
  fromPath: string | undefined,
  role: UserRole,
  vendorStatus?: string,
  vendorId?: string,
): string {
  const fallback = getPostAuthPath(role, vendorStatus);
  if (!isSafeNextPath(fromPath)) return fallback;
  const [pathname] = fromPath.split(/[?#]/);
  if (pathname === ROUTES.HOME) return fallback;

  if (isWithin(pathname, ROUTES.ADMIN)) {
    return role === 'admin' || role === 'super_admin' ? fromPath : fallback;
  }
  if (isWithin(pathname, ROUTES.VENDOR)) {
    const hasVendorAccess =
      role === 'vendor' || Boolean(vendorId) || Boolean(vendorStatus);
    return hasVendorAccess ? fromPath : fallback;
  }
  return fromPath;
}
