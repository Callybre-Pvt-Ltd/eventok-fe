import { useQuery } from '@tanstack/react-query';
import { vendorQueryKey } from '@/constants/vendorApplication';
import { useAuth } from '@/hooks/auth/use-auth';
import { vendorService } from '@/services';

/** The signed-in user's own vendor profile. Every vendor screen shares this cache entry. */
export function useMyVendor() {
  const { session } = useAuth();
  const user = session?.user;

  const query = useQuery({
    queryKey: vendorQueryKey(user?.id),
    queryFn: async () => {
      const res = await vendorService.getMe();
      if (res.error || !res.data) throw new Error(res.error ?? '');
      return res.data;
    },
    enabled: Boolean(user?.vendorId) || user?.role === 'vendor',
  });

  return {
    vendor: query.data ?? null,
    // The session already knows the id, so lists need not wait for the profile.
    vendorId: user?.vendorId ?? query.data?.id ?? '',
    isApproved: query.data?.status === 'approved',
    isLoading: query.isLoading,
    isError: query.isError,
    refetch: () => void query.refetch(),
  };
}
