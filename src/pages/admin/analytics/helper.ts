import { useNavigate } from 'react-router-dom';
import { useVendorAnalytics } from '@/components/admin/vendor-analytics/helper';
import { ROUTES } from '@/constants/routes';
import { useAdminStats } from '@/hooks/admin/use-admin-stats';
import { usePaymentsSummary } from '@/hooks/admin/use-payments-summary';

export function useAdminAnalytics() {
  const navigate = useNavigate();
  const vendors = useVendorAnalytics();
  const stats = useAdminStats();
  const summary = usePaymentsSummary();

  return {
    vendors,
    pendingVendors: stats.data?.pendingVendors,
    collected: summary.data?.gross_revenue,
    openVendors: (status: string) =>
      navigate(
        status === 'all'
          ? ROUTES.ADMIN_VENDORS
          : `${ROUTES.ADMIN_VENDORS}?status=${status}`,
      ),
  };
}
