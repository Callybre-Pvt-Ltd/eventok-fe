import { Button, Tag } from 'antd';
import dayjs from 'dayjs';
import { Calendar, Plus, Wrench } from 'lucide-react';
import { useTranslation } from 'react-i18next';
import { Link } from 'react-router-dom';
import { EmptyState } from '@/components/global/empty-state';
import { ErrorState } from '@/components/global/error-state';
import { LoadingState } from '@/components/global/loading-state';
import { ROUTES } from '@/constants/routes';
import { formatPrice } from '@/utils/storefront/pricing';
import {
  BOOKING_STATUS_COLOR,
  vendorStatusLabelKey,
} from '@/utils/vendor-bookings';
import { useVendorDashboard } from './helper';
import {
  ActionStack,
  BlockHeader,
  BlockTitle,
  BookingInfo,
  BookingList,
  BookingMeta,
  BookingRow,
  BookingTitle,
  DashboardColumn,
  DashboardGrid,
  DashboardWrap,
  GreetingEyebrow,
  GreetingHeader,
  GreetingSub,
  GreetingTitle,
  MetricLabel,
  MetricNumber,
  MetricsRow,
  MetricSubtext,
  MetricTile,
  PerformanceItem,
  PerformanceLabel,
  SectionBlock,
  TextLink,
} from './styled';

const VISIBLE_ROWS = 4;

export default function VendorDashboardPage() {
  const { t } = useTranslation();
  const dashboard = useVendorDashboard();
  const { vendor, pendingRequests, upcomingBookings } = dashboard;

  if (dashboard.isLoading) return <LoadingState />;
  if (dashboard.isError) {
    return (
      <ErrorState
        message={t('vendor.dashboardLoadError')}
        onRetry={dashboard.refetch}
      />
    );
  }

  return (
    <DashboardWrap>
      <GreetingHeader>
        <GreetingEyebrow>{t('vendor.dashboardTitle')}</GreetingEyebrow>
        <GreetingTitle>{dashboard.greeting}</GreetingTitle>
        <GreetingSub>{t('vendor.dashboardLead')}</GreetingSub>
      </GreetingHeader>

      <MetricsRow>
        {dashboard.metrics.map(metric => (
          <MetricTile key={metric.key}>
            <MetricLabel>{metric.label}</MetricLabel>
            <MetricNumber $accent={metric.accent}>{metric.value}</MetricNumber>
            <MetricSubtext>{metric.hint}</MetricSubtext>
          </MetricTile>
        ))}
      </MetricsRow>

      <DashboardGrid>
        <DashboardColumn>
          <SectionBlock>
            <BlockHeader>
              <BlockTitle>{t('vendor.pendingRequests')}</BlockTitle>
              <TextLink to={ROUTES.VENDOR_BOOKINGS}>
                {t('vendor.viewAll')}
              </TextLink>
            </BlockHeader>
            {pendingRequests.length === 0 ? (
              <EmptyState
                title={t('vendor.noPendingRequestsTitle')}
                description={t('vendor.noPendingRequests')}
              />
            ) : (
              <BookingList>
                {pendingRequests.slice(0, VISIBLE_ROWS).map(booking => (
                  <BookingRow key={booking.id}>
                    <BookingInfo>
                      <BookingTitle>
                        {booking.serviceName || t('vendor.serviceOrPackage')}
                      </BookingTitle>
                      <BookingMeta>
                        {[
                          booking.customerName || t('vendor.customer'),
                          dayjs(booking.eventDate).format('D MMM YYYY'),
                          formatPrice(Number(booking.totalAmount) || 0),
                        ].join(' · ')}
                      </BookingMeta>
                    </BookingInfo>
                    <Link to={ROUTES.VENDOR_BOOKINGS}>
                      <Button type="primary">{t('vendor.review')}</Button>
                    </Link>
                  </BookingRow>
                ))}
              </BookingList>
            )}
          </SectionBlock>

          <SectionBlock>
            <BlockHeader>
              <BlockTitle>{t('vendor.upcomingEvents')}</BlockTitle>
              <TextLink to={ROUTES.VENDOR_BOOKINGS}>
                {t('vendor.viewAll')}
              </TextLink>
            </BlockHeader>
            {upcomingBookings.length === 0 ? (
              <EmptyState
                title={t('vendor.noUpcomingEventsTitle')}
                description={t('vendor.noUpcomingEvents')}
              />
            ) : (
              <BookingList>
                {upcomingBookings.slice(0, VISIBLE_ROWS).map(booking => (
                  <BookingRow key={booking.id}>
                    <BookingInfo>
                      <BookingTitle>
                        {booking.serviceName || t('vendor.serviceOrPackage')}
                      </BookingTitle>
                      <BookingMeta>
                        {[
                          booking.customerName || t('vendor.customer'),
                          dayjs(booking.eventDate).format('D MMM YYYY'),
                          booking.city,
                        ]
                          .filter(Boolean)
                          .join(' · ')}
                      </BookingMeta>
                    </BookingInfo>
                    <Tag color={BOOKING_STATUS_COLOR[booking.status]}>
                      {t(vendorStatusLabelKey(booking.status))}
                    </Tag>
                  </BookingRow>
                ))}
              </BookingList>
            )}
          </SectionBlock>
        </DashboardColumn>

        <DashboardColumn>
          <SectionBlock>
            <BlockTitle>{t('vendor.quickActions')}</BlockTitle>
            <ActionStack>
              <Link to={`${ROUTES.VENDOR_SERVICES}/new`}>
                <Button
                  type="primary"
                  size="large"
                  block
                  icon={<Plus size={15} />}
                >
                  {t('vendor.addService')}
                </Button>
              </Link>
              <Link to={ROUTES.VENDOR_SERVICES}>
                <Button size="large" block icon={<Wrench size={15} />}>
                  {t('vendor.manageServices')}
                </Button>
              </Link>
              <Link to={ROUTES.VENDOR_BOOKINGS}>
                <Button size="large" block icon={<Calendar size={15} />}>
                  {t('vendor.reviewBookings')}
                </Button>
              </Link>
            </ActionStack>
          </SectionBlock>

          {vendor && (
            <SectionBlock>
              <BlockTitle>{t('vendor.accountStatus')}</BlockTitle>
              <div>
                <PerformanceItem>
                  <PerformanceLabel>
                    {t('vendor.verification')}
                  </PerformanceLabel>
                  <Tag
                    color={
                      vendor.status === 'approved'
                        ? 'green'
                        : vendor.status === 'rejected'
                        ? 'red'
                        : 'orange'
                    }
                  >
                    {t(`onboarding.status_${vendor.status}`)}
                  </Tag>
                </PerformanceItem>
                <PerformanceItem>
                  <PerformanceLabel>{t('auth.city')}</PerformanceLabel>
                  <strong>{vendor.city || t('vendor.notSet')}</strong>
                </PerformanceItem>
                <PerformanceItem>
                  <PerformanceLabel>{t('vendor.services')}</PerformanceLabel>
                  <strong>
                    {t('vendor.liveAndDraft', {
                      live: dashboard.liveServices,
                      drafts: dashboard.draftServices,
                    })}
                  </strong>
                </PerformanceItem>
                <PerformanceItem>
                  <PerformanceLabel>{t('vendor.packages')}</PerformanceLabel>
                  <strong>{dashboard.packagesCount}</strong>
                </PerformanceItem>
              </div>
              <TextLink to={ROUTES.VENDOR_PROFILE}>
                {t('vendor.manageProfile')}
              </TextLink>
            </SectionBlock>
          )}
        </DashboardColumn>
      </DashboardGrid>
    </DashboardWrap>
  );
}
