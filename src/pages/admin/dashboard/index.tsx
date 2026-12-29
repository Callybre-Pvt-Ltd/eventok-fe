import {
  Banknote,
  Calendar,
  Image as ImageIcon,
  IndianRupee,
  ShieldCheck,
  Star,
  Wrench,
} from 'lucide-react';
import { useTranslation } from 'react-i18next';
import { EmptyState } from '@/components/global/empty-state';
import { ErrorState } from '@/components/global/error-state';
import { LoadingState } from '@/components/global/loading-state';
import { AdminStatusBadge } from '@/components/ui/admin-table';
import { ROUTES } from '@/constants/routes';
import { formatDate, formatRupees } from '@/utils/admin/format';
import { useAdminDashboard } from './helper';
import {
  ActionCount,
  ActionTile,
  ActionTileGrid,
  BlockHeader,
  BlockTitle,
  CockpitEyebrow,
  CockpitGrid,
  CockpitHeader,
  CockpitSub,
  CockpitTitle,
  CockpitWrap,
  FeedInfo,
  FeedList,
  FeedMeta,
  FeedRow,
  FeedTitle,
  MetricLabel,
  MetricNumber,
  MetricsRow,
  MetricSubtext,
  MetricTile,
  SectionBlock,
  SideColumn,
  TextLink,
} from './styled';

const WAITING_VENDORS = `${ROUTES.ADMIN_VENDORS}?status=pending`;

export default function AdminDashboardPage() {
  const { t } = useTranslation();
  const {
    isSuperAdmin,
    stats,
    collected,
    vendors,
    waitingVendors,
    waitingCount,
    bookings,
  } = useAdminDashboard();

  const totals = stats.data;

  const metrics = [
    {
      label: t('admin.paymentsCollected'),
      value: collected === undefined ? '—' : formatRupees(collected),
      note: t('admin.metricCollectedNote'),
      accent: true,
    },
    {
      label: t('admin.totalBookings'),
      value: totals?.totalBookings ?? '—',
      note: t('admin.metricBookingsNote', {
        count: totals?.bookingsThisMonth ?? 0,
      }),
    },
    {
      label: t('admin.totalVendors'),
      value: totals?.totalVendors ?? '—',
      note: t('admin.metricVendorsNote'),
    },
    {
      label: t('admin.totalCustomers'),
      value: totals?.totalCustomers ?? '—',
      note: t('admin.metricCustomersNote'),
    },
  ];

  const queues = [
    {
      to: WAITING_VENDORS,
      icon: ShieldCheck,
      label: t('admin.queueVendors'),
      count: totals?.pendingVendors,
    },
    {
      to: ROUTES.ADMIN_PAYOUTS,
      icon: Banknote,
      label: t('admin.queuePayouts'),
      count: totals?.pendingPayouts,
    },
    {
      to: ROUTES.ADMIN_REVIEWS,
      icon: Star,
      label: t('admin.queueReviews'),
      count: totals?.pendingReviews,
    },
    {
      to: ROUTES.ADMIN_BOOKINGS,
      icon: Calendar,
      label: t('admin.bookings'),
    },
    {
      to: ROUTES.ADMIN_PAYMENTS,
      icon: IndianRupee,
      label: t('admin.payments'),
    },
    {
      to: ROUTES.ADMIN_SERVICES,
      icon: Wrench,
      label: t('admin.services'),
    },
    {
      to: ROUTES.ADMIN_HERO_SLIDES,
      icon: ImageIcon,
      label: t('admin.heroSlides'),
    },
  ];

  return (
    <CockpitWrap>
      <CockpitHeader>
        <CockpitEyebrow>{t('admin.navOverview')}</CockpitEyebrow>
        <CockpitTitle>
          {isSuperAdmin
            ? t('admin.superAdminDashboardTitle')
            : t('admin.dashboardTitle')}
        </CockpitTitle>
        <CockpitSub>{t('admin.dashboardLead')}</CockpitSub>
      </CockpitHeader>

      {stats.error && !totals ? (
        <ErrorState
          message={stats.error.message}
          onRetry={() => void stats.refetch()}
        />
      ) : (
        <MetricsRow>
          {metrics.map(metric => (
            <MetricTile key={metric.label} $accent={metric.accent}>
              <MetricLabel>{metric.label}</MetricLabel>
              <MetricNumber $accent={metric.accent}>
                {metric.value}
              </MetricNumber>
              <MetricSubtext>{metric.note}</MetricSubtext>
            </MetricTile>
          ))}
        </MetricsRow>
      )}

      <CockpitGrid>
        <SectionBlock>
          <BlockHeader>
            <BlockTitle>{t('admin.waitingVendorsTitle')}</BlockTitle>
            <TextLink to={WAITING_VENDORS}>
              {vendors.data
                ? t('admin.viewAllCount', { count: waitingCount })
                : t('admin.viewAll')}
            </TextLink>
          </BlockHeader>

          {vendors.isLoading ? (
            <LoadingState />
          ) : vendors.error && !vendors.data ? (
            <ErrorState
              message={vendors.error.message}
              onRetry={() => void vendors.refetch()}
            />
          ) : waitingVendors.length === 0 ? (
            <EmptyState description={t('admin.noPending')} />
          ) : (
            <FeedList>
              {waitingVendors.map(vendor => (
                <FeedRow key={vendor.id}>
                  <FeedInfo>
                    <FeedTitle>{vendor.businessName}</FeedTitle>
                    <FeedMeta>
                      {t('admin.appliedOn', {
                        date: formatDate(vendor.createdAt),
                      })}
                      {vendor.city && ` · ${vendor.city}`}
                    </FeedMeta>
                  </FeedInfo>
                  <TextLink to={`${WAITING_VENDORS}&review=${vendor.id}`}>
                    {t('admin.review')}
                  </TextLink>
                </FeedRow>
              ))}
            </FeedList>
          )}
        </SectionBlock>

        <SideColumn>
          <SectionBlock>
            <BlockHeader>
              <BlockTitle>{t('admin.queuesTitle')}</BlockTitle>
            </BlockHeader>
            <ActionTileGrid>
              {queues.map(queue => (
                <ActionTile key={queue.to} to={queue.to}>
                  <queue.icon size={18} />
                  <span>{queue.label}</span>
                  {Boolean(queue.count) && (
                    <ActionCount>{queue.count}</ActionCount>
                  )}
                </ActionTile>
              ))}
            </ActionTileGrid>
          </SectionBlock>

          <SectionBlock>
            <BlockHeader>
              <BlockTitle>{t('admin.recentBookings')}</BlockTitle>
              <TextLink to={ROUTES.ADMIN_BOOKINGS}>
                {t('admin.allBookings')}
              </TextLink>
            </BlockHeader>
            {bookings.isLoading ? (
              <LoadingState />
            ) : bookings.error && !bookings.data ? (
              <ErrorState
                message={bookings.error.message}
                onRetry={() => void bookings.refetch()}
              />
            ) : bookings.data?.length ? (
              <FeedList>
                {bookings.data.map(booking => (
                  <FeedRow key={booking.id}>
                    <FeedInfo>
                      <FeedTitle>
                        {booking.serviceName || booking.eventType}
                      </FeedTitle>
                      <FeedMeta>
                        {formatDate(booking.eventDate)} ·{' '}
                        {formatRupees(booking.totalAmount)}
                      </FeedMeta>
                    </FeedInfo>
                    <AdminStatusBadge
                      status={booking.status}
                      label={t(`admin.statuses.${booking.status}`)}
                    />
                  </FeedRow>
                ))}
              </FeedList>
            ) : (
              <EmptyState description={t('admin.bookingEmpty')} />
            )}
          </SectionBlock>
        </SideColumn>
      </CockpitGrid>
    </CockpitWrap>
  );
}
