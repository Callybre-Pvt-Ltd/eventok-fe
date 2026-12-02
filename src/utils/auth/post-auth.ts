import { ROUTES } from '@/constants/routes';
import type { UserRole } from '@/types';

const AUTH_INTENT_KEY = 'eventok_auth_intent';
const VENDOR_DRAFT_KEY = 'eventok_pending_vendor_draft';
const VENDOR_MODAL_KEY = 'eventok_open_vendor_modal';

export type AuthIntent = 'vendor' | 'customer';

export interface PendingVendorDraft {
  businessName: string;
  phone?: string;
  city?: string;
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

export function setPendingVendorDraft(draft: PendingVendorDraft | null) {
  if (!draft || !draft.businessName.trim()) {
    sessionStorage.removeItem(VENDOR_DRAFT_KEY);
    return;
  }
  sessionStorage.setItem(VENDOR_DRAFT_KEY, JSON.stringify(draft));
}

export function consumePendingVendorDraft(): PendingVendorDraft | null {
  const raw = sessionStorage.getItem(VENDOR_DRAFT_KEY);
  if (!raw) return null;
  sessionStorage.removeItem(VENDOR_DRAFT_KEY);
  try {
    const parsed = JSON.parse(raw) as Partial<PendingVendorDraft>;
    if (typeof parsed.businessName === 'string' && parsed.businessName.trim()) {
      return {
        businessName: parsed.businessName.trim(),
        phone:
          typeof parsed.phone === 'string' ? parsed.phone.trim() : undefined,
        city: typeof parsed.city === 'string' ? parsed.city.trim() : undefined,
      };
    }
  } catch {
    // Ignore malformed draft
  }
  return null;
}

export function clearAuthStorage() {
  sessionStorage.removeItem(AUTH_INTENT_KEY);
  sessionStorage.removeItem(VENDOR_DRAFT_KEY);
  sessionStorage.removeItem(VENDOR_MODAL_KEY);
}

export function getPostAuthPath(role: UserRole, vendorStatus?: string): string {
  if (role === 'admin' || role === 'super_admin') return ROUTES.ADMIN_DASHBOARD;
  if (role === 'vendor') {
    return vendorStatus === 'approved'
      ? ROUTES.VENDOR_DASHBOARD
      : ROUTES.VENDOR_PENDING;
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
): string {
  const fallback = getPostAuthPath(role, vendorStatus);
  if (!fromPath || fromPath === ROUTES.HOME) return fallback;

  if (fromPath.startsWith('/admin')) {
    return role === 'admin' || role === 'super_admin' ? fromPath : fallback;
  }

  if (fromPath.startsWith('/vendor')) {
    if (role !== 'vendor') return fallback;
    if (
      fromPath === ROUTES.VENDOR_PENDING ||
      fromPath.startsWith('/vendor/onboarding')
    ) {
      return fromPath;
    }
    return vendorStatus === 'approved' ? fromPath : ROUTES.VENDOR_PENDING;
  }

  if (
    fromPath.startsWith('/customer') ||
    // Shoppers who signed in mid-purchase must land back on the purchase, not a dashboard.
    fromPath === ROUTES.CHECKOUT ||
    fromPath === ROUTES.CART
  ) {
    return fromPath;
  }
  return fallback;
}
