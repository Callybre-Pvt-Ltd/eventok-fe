import { useAuth } from '@/hooks/auth/use-auth';

export function useCustomerProfile() {
  const { session, refreshSession } = useAuth();
  const user = session?.user;
  const hasVendorAccount =
    user?.role === 'vendor' ||
    Boolean(user?.vendorId) ||
    Boolean(user?.vendorStatus);
  return { user, hasVendorAccount, refreshSession };
}
