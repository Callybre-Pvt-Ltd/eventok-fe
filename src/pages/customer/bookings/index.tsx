import { Button } from 'antd';
import { CheckCircle2 } from 'lucide-react';
import { Link } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { BookingCard } from '@/components/customer-bookings/booking-card';
import { ConsolidatedCard } from '@/components/customer-bookings/consolidated-card';
import { AppPagination } from '@/components/global/app-pagination';
import { EmptyState } from '@/components/global/empty-state';
import { ErrorState } from '@/components/global/error-state';
import { LoadingState } from '@/components/global/loading-state';
import { usePortalPalette } from '@/components/ui/portal-primitives/helper';
import { ROUTES } from '@/constants/routes';
import { BOOKINGS_PAGE_SIZE, useCustomerBookings } from './helper';
import {
  ConfirmedBanner,
  ConfirmedBannerBody,
  ConfirmedBannerText,
  ConfirmedBannerTitle,
  ConsolidatedSection,
  List,
  PageTitle,
  SectionHeader,
  SectionHeading,
} from './styled';

export default function CustomerBookingsPage() {
  const { t } = useTranslation();
  const { palette } = usePortalPalette();
  const page = useCustomerBookings();

  if (page.isLoading) return <LoadingState />;
  if (page.error) {
    return (
      <ErrorState
        message={t('customer.bookingsLoadError')}
        onRetry={page.refetch}
      />
    );
  }

  return (
    <>
      <PageTitle $palette={palette}>{t('customer.bookings')}</PageTitle>

      {page.confirmedRef && (
        <ConfirmedBanner role="status">
          <ConfirmedBannerBody>
            <CheckCircle2 size={22} aria-hidden="true" />
            <div>
              <ConfirmedBannerTitle>
                {t('customer.bookingConfirmedBannerTitle')}
              </ConfirmedBannerTitle>
              <ConfirmedBannerText>
                {t('customer.bookingConfirmedBannerCopy', {
                  ref: page.confirmedRef,
                })}
              </ConfirmedBannerText>
            </div>
          </ConfirmedBannerBody>
          <Button type="default" onClick={page.dismissConfirmed}>
            {t('customer.dismissBanner')}
          </Button>
        </ConfirmedBanner>
      )}

      {page.groupTotal === 0 && page.bookingTotal === 0 && (
        <EmptyState
          description={t('customer.noBookings')}
          action={
            <Link to={ROUTES.SHOP}>
              <Button type="primary">{t('customer.browseVendors')}</Button>
            </Link>
          }
        />
      )}

      {page.groupTotal > 0 && (
        <ConsolidatedSection>
          <SectionHeader>
            <SectionHeading>
              {t('customer.consolidatedRequests')}
            </SectionHeading>
            <Link to={ROUTES.ONE_CLICK_BOOKING}>
              <Button type="default">{t('customer.planAnotherEvent')}</Button>
            </Link>
          </SectionHeader>
          <List>
            {page.groups.map(group => (
              <ConsolidatedCard
                key={group.id}
                group={group}
                bookingsById={page.bookingsById}
              />
            ))}
          </List>
          <AppPagination
            current={page.groupPage}
            total={page.groupTotal}
            pageSize={BOOKINGS_PAGE_SIZE}
            onChange={page.setGroupPage}
          />
        </ConsolidatedSection>
      )}

      {page.bookingTotal > 0 && (
        <>
          {page.groupTotal > 0 && (
            <SectionHeader>
              <SectionHeading>
                {t('customer.individualBookings')}
              </SectionHeading>
            </SectionHeader>
          )}
          <List>
            {page.bookings.map(booking => (
              <BookingCard key={booking.id} booking={booking} />
            ))}
          </List>
          <AppPagination
            current={page.bookingPage}
            total={page.bookingTotal}
            pageSize={BOOKINGS_PAGE_SIZE}
            onChange={page.setBookingPage}
          />
        </>
      )}
    </>
  );
}
