import dayjs from 'dayjs';
import { Wallet } from 'lucide-react';
import { useTranslation } from 'react-i18next';
import { AppPagination } from '@/components/global/app-pagination';
import { EmptyState } from '@/components/global/empty-state';
import { ErrorState } from '@/components/global/error-state';
import { LoadingState } from '@/components/global/loading-state';
import { AdminStatusBadge } from '@/components/ui/admin-table';
import { usePortalPalette } from '@/components/ui/portal-primitives/helper';
import { formatPrice } from '@/utils/storefront/pricing';
import { ListingTips } from '@/components/vendor/listing-tips';
import { PAYOUTS_PAGE_SIZE, payoutAmount, useVendorEarnings } from './helper';
import {
  ItemMeta,
  ItemTitle,
  List,
  ListItem,
  PageHeader,
  PageLead,
  PageTitle,
  PayoutIcon,
  PayoutRow,
  PayoutSummary,
  StatCard,
  StatLabel,
  StatsGrid,
  StatValue,
} from './styled';

export default function VendorEarningsPage() {
  const { t } = useTranslation();
  const { palette } = usePortalPalette();
  const earnings = useVendorEarnings();

  if (earnings.isLoading) return <LoadingState />;
  if (earnings.isError) {
    return (
      <ErrorState
        message={t('vendor.earningsLoadError')}
        onRetry={earnings.refetch}
      />
    );
  }

  return (
    <>
      <PageHeader>
        <div>
          <PageTitle $palette={palette}>{t('vendor.earningsTitle')}</PageTitle>
          <PageLead $palette={palette}>{t('vendor.earningsLead')}</PageLead>
        </div>
      </PageHeader>

      <StatsGrid>
        {earnings.stats.map(stat => (
          <StatCard $palette={palette} key={stat.labelKey}>
            <StatLabel $palette={palette}>{t(stat.labelKey)}</StatLabel>
            <StatValue $palette={palette}>{formatPrice(stat.value)}</StatValue>
          </StatCard>
        ))}
      </StatsGrid>

      {earnings.count === 0 ? (
        <EmptyState
          title={t('vendor.noPayoutsTitle')}
          description={t('vendor.noPayouts')}
        />
      ) : (
        <>
          <List>
            {earnings.items.map(payout => (
              <ListItem $palette={palette} key={payout.id}>
                <PayoutRow>
                  <PayoutSummary>
                    <PayoutIcon>
                      <Wallet size={17} />
                    </PayoutIcon>
                    <div>
                      <ItemTitle $palette={palette}>
                        {formatPrice(payoutAmount(payout))}
                      </ItemTitle>
                      <ItemMeta $palette={palette}>
                        {t('vendor.payoutRef', { ref: payout.id.slice(0, 8) })}
                        {' · '}
                        {dayjs(payout.created_at).format('D MMM YYYY')}
                      </ItemMeta>
                    </div>
                  </PayoutSummary>
                  <AdminStatusBadge status={payout.status} />
                </PayoutRow>
              </ListItem>
            ))}
          </List>
          <AppPagination
            current={earnings.page}
            total={earnings.count}
            pageSize={PAYOUTS_PAGE_SIZE}
            onChange={earnings.setPage}
          />
        </>
      )}
      <ListingTips />
    </>
  );
}
