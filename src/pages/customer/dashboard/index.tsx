import dayjs from 'dayjs';
import { Button, Tag } from 'antd';
import { ArrowRight, CalendarCheck2, Store } from 'lucide-react';
import { useTranslation } from 'react-i18next';
import { Link } from 'react-router-dom';
import { StatusBadge } from '@/components/customer-bookings/booking-card/styled';
import { EmptyState } from '@/components/global/empty-state';
import { ErrorState } from '@/components/global/error-state';
import { LoadingState } from '@/components/global/loading-state';
import { RecentlyViewed } from '@/components/storefront/recently-viewed';
import { SuggestedServices } from '@/components/storefront/suggested-services';
import { ROUTES } from '@/constants/routes';
import { bookingLabelKey, bookingTone } from '@/utils/booking-status';
import { formatPrice } from '@/utils/storefront/pricing';
import { useCustomerDashboard } from './helper';
import {
  BlockHeader,
  BlockTitle,
  BlockTitleGroup,
  BookingInfo,
  BookingList,
  BookingMeta,
  BookingRow,
  BookingTitle,
  HubGrid,
  HubHeader,
  HubSub,
  HubTitle,
  HubWrap,
  LauncherCard,
  LauncherIconWrap,
  LauncherLeft,
  LauncherList,
  LauncherSub,
  LauncherText,
  LauncherTitle,
  SectionBlock,
} from './styled';

export default function CustomerDashboardPage() {
  const { t } = useTranslation();
  const dashboard = useCustomerDashboard();

  if (dashboard.isLoading) return <LoadingState />;
  if (dashboard.isError) {
    return (
      <ErrorState
        message={t('customer.bookingsLoadError')}
        onRetry={dashboard.refetch}
      />
    );
  }

  return (
    <HubWrap>
      <HubHeader>
        <div>
          <HubTitle>{t('customer.dashboardTitle')}</HubTitle>
          <HubSub>{t('customer.dashboardSubtitle')}</HubSub>
        </div>
        <Link
          to={
            dashboard.isVendor ? ROUTES.VENDOR_DASHBOARD : ROUTES.BECOME_VENDOR
          }
        >
          <Button icon={<Store size={16} />}>
            {dashboard.isVendor
              ? t('customer.openVendorPortal')
              : t('customer.becomeVendor')}
          </Button>
        </Link>
      </HubHeader>

      <HubGrid>
        <SectionBlock>
          <BlockHeader>
            <BlockTitleGroup>
              <CalendarCheck2 size={18} aria-hidden="true" />
              <BlockTitle>{t('customer.bookingHistory')}</BlockTitle>
              {dashboard.upcoming > 0 && (
                <Tag color="orange">
                  {t('customer.upcomingCount', { count: dashboard.upcoming })}
                </Tag>
              )}
            </BlockTitleGroup>
            <Button type="link" size="small" onClick={dashboard.openBookings}>
              {t('customer.allBookings', { count: dashboard.total })}
            </Button>
          </BlockHeader>

          {dashboard.total === 0 ? (
            <EmptyState
              icon={CalendarCheck2}
              description={t('customer.noBookings')}
              action={
                <Link to={ROUTES.ONE_CLICK_BOOKING}>
                  <Button type="primary">{t('storefront.planCardCta')}</Button>
                </Link>
              }
            />
          ) : (
            <BookingList>
              {dashboard.recentBookings.map(booking => (
                <BookingRow key={booking.id} onClick={dashboard.openBookings}>
                  <BookingInfo>
                    <BookingTitle>
                      {booking.serviceName || booking.eventType}
                    </BookingTitle>
                    <BookingMeta>
                      {t('customer.eventDate')}:{' '}
                      <strong>
                        {dayjs(booking.eventDate).format('DD MMM YYYY')}
                      </strong>
                      {booking.totalAmount !== undefined &&
                        ` · ${formatPrice(Number(booking.totalAmount) || 0)}`}
                    </BookingMeta>
                  </BookingInfo>
                  <StatusBadge $tone={bookingTone(booking.status)}>
                    {t(bookingLabelKey(booking.status))}
                  </StatusBadge>
                </BookingRow>
              ))}
            </BookingList>
          )}
        </SectionBlock>

        <SectionBlock>
          <BlockHeader>
            <BlockTitle>{t('customer.quickActions')}</BlockTitle>
          </BlockHeader>
          <LauncherList>
            {dashboard.launchers.map(launcher => (
              <LauncherCard
                key={launcher.key}
                type="button"
                onClick={launcher.open}
              >
                <LauncherLeft>
                  <LauncherIconWrap>
                    <launcher.icon size={18} />
                  </LauncherIconWrap>
                  <LauncherText>
                    <LauncherTitle>{launcher.title}</LauncherTitle>
                    <LauncherSub>{launcher.description}</LauncherSub>
                  </LauncherText>
                </LauncherLeft>
                <ArrowRight size={16} aria-hidden="true" />
              </LauncherCard>
            ))}
          </LauncherList>
        </SectionBlock>
      </HubGrid>

      <SuggestedServices />
      <RecentlyViewed />
    </HubWrap>
  );
}
