import { useTranslation } from 'react-i18next';
import { AdminPageHeader } from '@/components/admin/page-header';
import { VendorOverview } from '@/components/admin/vendor-analytics';
import { ErrorState } from '@/components/global/error-state';
import { LoadingState } from '@/components/global/loading-state';
import { usePortalPalette } from '@/components/ui/portal-primitives/helper';
import { formatRupees } from '@/utils/admin/format';
import { useAdminAnalytics } from './helper';
import { StatCard, StatLabel, StatsGrid, StatValue } from './styled';

export default function AdminAnalyticsPage() {
  const { t } = useTranslation();
  const { palette } = usePortalPalette();
  const { vendors, pendingVendors, collected, openVendors } =
    useAdminAnalytics();

  return (
    <>
      <AdminPageHeader
        eyebrow={t('admin.navOverview')}
        title={t('admin.analytics')}
        lead={t('admin.analyticsLead')}
      />
      <StatsGrid>
        <StatCard $palette={palette}>
          <StatLabel $palette={palette}>{t('admin.queueVendors')}</StatLabel>
          <StatValue $palette={palette}>{pendingVendors ?? '—'}</StatValue>
        </StatCard>
        <StatCard $palette={palette}>
          <StatLabel $palette={palette}>
            {t('admin.paymentsCollected')}
          </StatLabel>
          <StatValue $palette={palette}>
            {collected === undefined ? '—' : formatRupees(collected)}
          </StatValue>
        </StatCard>
      </StatsGrid>
      {vendors.data ? (
        <VendorOverview
          data={vendors.data}
          rangeDays={vendors.rangeDays}
          onRangeChange={vendors.setRangeDays}
          isFetching={vendors.isFetching}
          onSelectStatus={openVendors}
        />
      ) : vendors.isError ? (
        <ErrorState onRetry={vendors.refetch} />
      ) : (
        <LoadingState />
      )}
    </>
  );
}
