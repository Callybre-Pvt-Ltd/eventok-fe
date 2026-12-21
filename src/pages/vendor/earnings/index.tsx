import { Wallet } from 'lucide-react';
import { useTranslation } from 'react-i18next';
import { EmptyState } from '@/components/global/empty-state';
import { LoadingState } from '@/components/global/loading-state';
import { AdminStatusBadge } from '@/components/ui/admin-table';
import { usePortalPalette } from '@/components/ui/portal-primitives/helper';
import { useVendorEarnings } from './helper';
import {
  ItemMeta,
  ItemTitle,
  List,
  ListItem,
  PageEyebrow,
  PageHeader,
  PageLead,
  PageTitle,
  StatCard,
  StatLabel,
  StatValue,
  StatsGrid,
} from './styled';

export default function VendorEarningsPage() {
  const { t } = useTranslation();
  const { palette } = usePortalPalette();
  const { total, pending, items, isLoading } = useVendorEarnings();

  if (isLoading) return <LoadingState />;

  const settled = Math.max(0, total - pending);

  return (
    <>
      <PageHeader>
        <div>
          <PageEyebrow>Partner Finance</PageEyebrow>
          <PageTitle $palette={palette}>{t('vendor.earningsTitle')}</PageTitle>
          <PageLead $palette={palette}>
            Track your net payout settlements, pending disbursements, and
            completed event earnings.
          </PageLead>
        </div>
      </PageHeader>

      <StatsGrid>
        <StatCard $palette={palette}>
          <StatLabel $palette={palette}>{t('vendor.totalEarnings')}</StatLabel>
          <StatValue $palette={palette}>
            ₹{total.toLocaleString('en-IN')}
          </StatValue>
        </StatCard>
        <StatCard $palette={palette}>
          <StatLabel $palette={palette}>Settled Payouts</StatLabel>
          <StatValue $palette={palette}>
            ₹{settled.toLocaleString('en-IN')}
          </StatValue>
        </StatCard>
        <StatCard $palette={palette}>
          <StatLabel $palette={palette}>Pending</StatLabel>
          <StatValue $palette={palette}>
            ₹{pending.toLocaleString('en-IN')}
          </StatValue>
        </StatCard>
      </StatsGrid>

      {items.length === 0 ? (
        <EmptyState description="No payout settlements recorded yet. Completed bookings appear here once eligible for payout." />
      ) : (
        <List>
          {items.map(payout => {
            const amount = Number(payout.vendor_amount ?? payout.amount ?? 0);
            const dateText = new Date(payout.created_at).toLocaleDateString(
              'en-IN',
              { day: 'numeric', month: 'short', year: 'numeric' },
            );
            return (
              <ListItem $palette={palette} key={payout.id}>
                <div
                  style={{
                    display: 'flex',
                    flexWrap: 'wrap',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                    gap: '0.75rem',
                  }}
                >
                  <div
                    style={{
                      display: 'flex',
                      alignItems: 'center',
                      gap: '0.75rem',
                    }}
                  >
                    <div
                      style={{
                        display: 'inline-flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        width: 38,
                        height: 38,
                        borderRadius: '0.65rem',
                        background: 'var(--color-primary-light)',
                        color: 'var(--color-primary)',
                      }}
                    >
                      <Wallet size={17} />
                    </div>
                    <div>
                      <ItemTitle $palette={palette}>
                        ₹{amount.toLocaleString('en-IN')}
                      </ItemTitle>
                      <ItemMeta $palette={palette}>
                        Payout #{String(payout.id).slice(0, 8)} · {dateText}
                      </ItemMeta>
                    </div>
                  </div>

                  <AdminStatusBadge status={payout.status} />
                </div>
              </ListItem>
            );
          })}
        </List>
      )}
    </>
  );
}
