import { useTranslation } from 'react-i18next';
import { useNavigate } from 'react-router-dom';
import { ErrorState } from '@/components/global/error-state';
import { LoadingState } from '@/components/global/loading-state';
import { VendorOverview } from '@/components/admin/vendor-analytics';
import { useVendorAnalytics } from '@/components/admin/vendor-analytics/helper';
import { ROUTES } from '@/constants/routes';
import { usePortalPalette } from '@/components/ui/portal-primitives/helper';
import { useAdminAnalytics } from './helper';
import { PageTitle, StatCard, StatLabel, StatValue, StatsGrid } from './styled';

export default function AdminAnalyticsPage() {
  const { t } = useTranslation();
  const navigate = useNavigate();
  const { palette } = usePortalPalette();
  const { stats, isLoading } = useAdminAnalytics();
  const vendors = useVendorAnalytics();

  if (isLoading && !vendors.data) return <LoadingState />;

  return (
    <>
      <PageTitle $palette={palette}>{t('admin.analytics')}</PageTitle>
      <StatsGrid>
        <StatCard $palette={palette}>
          <StatLabel $palette={palette}>
            {t('admin.pendingApprovals')}
          </StatLabel>
          <StatValue $palette={palette}>
            {stats?.pendingApprovals ?? 0}
          </StatValue>
        </StatCard>
        <StatCard $palette={palette}>
          <StatLabel $palette={palette}>{t('admin.totalRevenue')}</StatLabel>
          <StatValue $palette={palette}>
            ₹{(stats?.totalRevenue ?? 0).toLocaleString()}
          </StatValue>
        </StatCard>
      </StatsGrid>
      {vendors.isError ? (
        <ErrorState onRetry={vendors.refetch} />
      ) : (
        vendors.data && (
          <VendorOverview
            data={vendors.data}
            rangeDays={vendors.rangeDays}
            onRangeChange={vendors.setRangeDays}
            isFetching={vendors.isFetching}
            onSelectStatus={statusFilter =>
              navigate(
                statusFilter === 'all'
                  ? ROUTES.ADMIN_VENDORS
                  : `${ROUTES.ADMIN_VENDORS}?status=${statusFilter}`,
              )
            }
          />
        )
      )}
    </>
  );
}
