import { useEffect, useId, useRef, useState } from 'react';
import { useUser } from '@clerk/react';
import { LogOut, Package, Shield, Store, User } from 'lucide-react';
import { ROUTES } from '@/constants/routes';
import { useAuth } from '@/hooks/auth/use-auth';
import type { UserRole } from '@/types';
import { getRoleLabel } from '@/utils/auth/roles';

import {
  MenuButton,
  MenuDivider,
  MenuItem,
  MenuItemButton,
  MenuPanel,
  MenuRoot,
  AvatarCircle,
  AvatarImage,
  MenuEmail,
  MenuRole,
} from './styled';

function resolveEmail(
  sessionEmail: string | undefined,
  clerkUser: ReturnType<typeof useUser>['user'],
): string {
  return (
    sessionEmail ||
    clerkUser?.primaryEmailAddress?.emailAddress ||
    clerkUser?.emailAddresses?.[0]?.emailAddress ||
    ''
  );
}

interface ProfileMenuProps {
  tone?: 'dark' | 'light';
  onOpenBecomeVendor?: () => void;
  onPreloadBecomeVendor?: () => void;
}

/** Compact circle — click to see email / portals / logout. */
export function ProfileMenu({
  tone = 'dark',
  onOpenBecomeVendor,
  onPreloadBecomeVendor,
}: ProfileMenuProps) {
  const { session, isSignedIn, logout } = useAuth();
  const { user: clerkUser, isLoaded: clerkUserLoaded } = useUser();
  const [open, setOpen] = useState(false);
  const rootRef = useRef<HTMLDivElement>(null);
  const menuId = useId();

  useEffect(() => {
    if (!open) return;
    const onPointer = (event: MouseEvent) => {
      if (!rootRef.current?.contains(event.target as Node)) setOpen(false);
    };
    const onKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setOpen(false);
    };
    document.addEventListener('mousedown', onPointer);
    document.addEventListener('keydown', onKey);
    return () => {
      document.removeEventListener('mousedown', onPointer);
      document.removeEventListener('keydown', onKey);
    };
  }, [open]);

  if (!isSignedIn) return null;

  const user = session?.user;
  const clerkRole =
    (clerkUser?.publicMetadata?.role as UserRole | undefined) ??
    (clerkUser?.unsafeMetadata?.eventok_role === 'VENDOR'
      ? 'vendor'
      : undefined);
  const role: UserRole | undefined = user?.role ?? clerkRole;
  const email = resolveEmail(user?.email, clerkUser);
  const letter = (email.trim()[0] || 'U').toUpperCase();
  const avatarUrl =
    clerkUserLoaded && clerkUser?.hasImage ? clerkUser.imageUrl : null;
  const hasVendorAccount =
    role === 'vendor' || Boolean(user?.vendorId) || Boolean(user?.vendorStatus);
  const vendorPath = ROUTES.VENDOR_DASHBOARD;

  return (
    <MenuRoot ref={rootRef}>
      <MenuButton
        type="button"
        $tone={tone}
        $compact
        aria-haspopup="menu"
        aria-expanded={open}
        aria-controls={menuId}
        aria-label={email ? `Account ${email}` : 'Account menu'}
        onClick={() => setOpen(value => !value)}
      >
        {avatarUrl ? (
          <AvatarImage src={avatarUrl} alt="" aria-hidden />
        ) : (
          <AvatarCircle aria-hidden>{letter}</AvatarCircle>
        )}
      </MenuButton>

      {open ? (
        <MenuPanel id={menuId} role="menu">
          <MenuEmail>
            {email || (clerkUserLoaded ? 'No email on account' : 'Loading…')}
          </MenuEmail>
          {(() => {
            const roleLabel = getRoleLabel(role, user?.vendorStatus);
            return roleLabel ? <MenuRole>{roleLabel}</MenuRole> : null;
          })()}

          {role === 'admin' || role === 'super_admin' ? (
            <MenuItem
              role="menuitem"
              to={ROUTES.ADMIN_DASHBOARD}
              onClick={() => setOpen(false)}
            >
              <Shield size={16} aria-hidden />
              {role === 'super_admin' ? 'Super Admin portal' : 'Admin portal'}
            </MenuItem>
          ) : null}

          {hasVendorAccount ? (
            <MenuItem
              role="menuitem"
              to={vendorPath}
              onClick={() => setOpen(false)}
            >
              <Store size={16} aria-hidden />
              Vendor portal
            </MenuItem>
          ) : onOpenBecomeVendor ? (
            <MenuItemButton
              role="menuitem"
              type="button"
              onMouseEnter={onPreloadBecomeVendor}
              onFocus={onPreloadBecomeVendor}
              onClick={() => {
                setOpen(false);
                onOpenBecomeVendor();
              }}
            >
              <Store size={16} aria-hidden />
              Become a vendor
            </MenuItemButton>
          ) : null}

          <MenuItem
            role="menuitem"
            to={ROUTES.CUSTOMER_DASHBOARD}
            onClick={() => setOpen(false)}
          >
            <User size={16} aria-hidden />
            Dashboard
          </MenuItem>
          <MenuItem
            role="menuitem"
            to={ROUTES.CUSTOMER_BOOKINGS}
            onClick={() => setOpen(false)}
          >
            <Package size={16} aria-hidden />
            My bookings
          </MenuItem>
          <MenuItem
            role="menuitem"
            to={ROUTES.CUSTOMER_PROFILE}
            onClick={() => setOpen(false)}
          >
            <User size={16} aria-hidden />
            My account
          </MenuItem>

          <MenuDivider />
          <MenuItemButton
            role="menuitem"
            type="button"
            onClick={() => {
              setOpen(false);
              void logout();
            }}
          >
            <LogOut size={16} aria-hidden />
            Logout
          </MenuItemButton>
        </MenuPanel>
      ) : null}
    </MenuRoot>
  );
}
