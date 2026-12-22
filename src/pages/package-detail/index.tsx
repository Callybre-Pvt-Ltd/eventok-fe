import { DatePicker, Input, TimePicker } from 'antd';
import dayjs from 'dayjs';
import { ArrowLeft } from 'lucide-react';
import { useTranslation } from 'react-i18next';
import { AddressSelector } from '@/components/addresses';
import { ErrorState } from '@/components/global/error-state';
import { LoadingState } from '@/components/global/loading-state';
import { StoreLayout } from '@/components/storefront/store-layout';
import { RecommendationStrip } from '@/components/storefront/recommendation-strip';
import { ROUTES } from '@/constants/routes';
import { formatPrice } from '@/utils/storefront/pricing';
import { usePackageDetailPage } from './helper';
import {
  Aside,
  BackLink,
  BookButton,
  Description,
  Hero,
  InclusionTag,
  Inclusions,
  Layout,
  Note,
  Page,
  PriceLabel,
  PriceRow,
  PriceValue,
  SavingsTag,
  SectionTitle,
  ServiceBody,
  ServiceCard,
  ServiceList,
  ServiceMeta,
  ServiceName,
  ServicePrice,
  ServiceThumb,
  ThumbFallback,
  Strike,
  Title,
  VendorName,
} from './styled';

export default function PackageDetailPage() {
  const { t } = useTranslation();
  const {
    pkg,
    recommendations,
    isLoading,
    error,
    retry,
    eventDate,
    setEventDate,
    eventType,
    setEventType,
    eventTime,
    setEventTime,
    notes,
    setNotes,
    selectedAddress,
    setSelectedAddress,
    book,
    isBooking,
    isSignedIn,
    user,
  } = usePackageDetailPage();

  if (isLoading || !pkg) {
    return (
      <StoreLayout>
        <Page>
          <BackLink to={ROUTES.PACKAGES}>
            <ArrowLeft size={15} />
            {t('storefront.packagesBack')}
          </BackLink>
          {isLoading ? (
            <LoadingState />
          ) : (
            <ErrorState message={error ?? undefined} onRetry={retry} />
          )}
        </Page>
      </StoreLayout>
    );
  }

  return (
    <StoreLayout>
      <Page>
        <BackLink to={ROUTES.PACKAGES}>
          <ArrowLeft size={15} />
          {t('storefront.packagesBack')}
        </BackLink>

        <Layout>
          <div>
            <Hero>
              {pkg.vendorName && <VendorName>{pkg.vendorName}</VendorName>}
              <Title>{pkg.name}</Title>
              {pkg.description && <Description>{pkg.description}</Description>}
            </Hero>

            <SectionTitle>
              {t('storefront.packageIncludes', {
                count: pkg.services.length,
              })}
            </SectionTitle>
            <ServiceList>
              {pkg.services.map(service => (
                <ServiceCard key={service.id}>
                  {service.images[0] ? (
                    <ServiceThumb
                      src={service.images[0]}
                      alt={service.title}
                      loading="lazy"
                    />
                  ) : (
                    <ThumbFallback aria-hidden="true">
                      {service.title.slice(0, 2).toUpperCase()}
                    </ThumbFallback>
                  )}
                  <ServiceBody>
                    <ServiceName to={`/product/${service.slug}`}>
                      {service.title}
                    </ServiceName>
                    {service.description && (
                      <ServiceMeta>{service.description}</ServiceMeta>
                    )}
                    <ServicePrice>{formatPrice(service.price)}</ServicePrice>
                    {service.whatsIncluded.length > 0 && (
                      <Inclusions>
                        {service.whatsIncluded.slice(0, 4).map(item => (
                          <InclusionTag key={item.label}>
                            {item.label}
                          </InclusionTag>
                        ))}
                      </Inclusions>
                    )}
                  </ServiceBody>
                </ServiceCard>
              ))}
            </ServiceList>
          </div>

          <Aside>
            <PriceLabel>{t('storefront.packagePriceLabel')}</PriceLabel>
            <PriceValue>{formatPrice(pkg.customerPrice)}</PriceValue>
            {pkg.individualTotal > pkg.customerPrice && (
              <PriceRow>
                <span>{t('storefront.packageIndividualTotal')}</span>
                <Strike>{formatPrice(pkg.individualTotal)}</Strike>
              </PriceRow>
            )}
            {pkg.savings > 0 && (
              <SavingsTag>
                {t('storefront.packagesSaving', {
                  amount: formatPrice(pkg.savings),
                })}
              </SavingsTag>
            )}

            <PriceLabel>{t('storefront.packageEventDate')}</PriceLabel>
            <DatePicker
              size="large"
              value={eventDate ? dayjs(eventDate) : null}
              onChange={value =>
                setEventDate(value ? value.format('YYYY-MM-DD') : '')
              }
              disabledDate={current =>
                current && current < dayjs().startOf('day')
              }
            />

            <PriceLabel>{t('storefront.packageEventType')}</PriceLabel>
            <Input
              size="large"
              value={eventType}
              onChange={e => setEventType(e.target.value)}
              placeholder="Wedding, Reception, Birthday..."
            />

            <PriceLabel>{t('storefront.packageEventTime')}</PriceLabel>
            <TimePicker
              size="large"
              format="h:mm A"
              use12Hours
              minuteStep={15}
              value={eventTime ? dayjs(eventTime, 'HH:mm') : null}
              onChange={val => setEventTime(val ? val.format('HH:mm') : '')}
            />

            <AddressSelector
              selectedAddressId={selectedAddress?.id ?? null}
              compact
              prefillDefaults={{
                fullName: user?.name,
                mobileNumber: user?.phone,
                city: user?.city,
              }}
              onSelectAddress={setSelectedAddress}
              onClearAddress={() => setSelectedAddress(null)}
            />

            <PriceLabel>{t('storefront.packageNotes')}</PriceLabel>
            <Input.TextArea
              rows={2}
              value={notes}
              onChange={e => setNotes(e.target.value)}
              placeholder={t('storefront.packageNotes')}
            />

            <BookButton type="button" onClick={book} disabled={isBooking}>
              {isSignedIn
                ? t('storefront.packageBook')
                : t('storefront.checkoutSignInToBook')}
            </BookButton>
            <Note>{t('storefront.packageBookNote')}</Note>
          </Aside>
        </Layout>

        {recommendations.length > 0 ? (
          <RecommendationStrip
            title="Pair Extras With This Package"
            subtitle="Customers booking bundles often add these complementary services"
            items={recommendations}
            showFilters
          />
        ) : null}
      </Page>
    </StoreLayout>
  );
}
