import { useTranslation } from 'react-i18next';
import { LoadingState } from '@/components/global/loading-state';
import { DetailsPanel } from '@/components/one-click-booking/details-panel';
import { DetailsSummary } from '@/components/one-click-booking/details-summary';
import { ModePicker } from '@/components/one-click-booking/mode-picker';
import { PackagesPanel } from '@/components/one-click-booking/packages-panel';
import { Receipt } from '@/components/one-click-booking/receipt';
import { ReviewPanel } from '@/components/one-click-booking/review-panel';
import { ServicesPanel } from '@/components/one-click-booking/services-panel';
import { TwoColumns } from '@/components/one-click-booking/shared/styled';
import { StepBar } from '@/components/one-click-booking/step-bar';
import { StoreLayout } from '@/components/storefront/store-layout';
import type { BookingMode } from '@/types/one-click-booking';
import { useOneClickBooking } from './helper';
import { Head, Lead, Page, Title } from './styled';

interface OneClickBookingPageProps {
  defaultMode?: BookingMode;
}

export default function OneClickBookingPage({
  defaultMode = 'smart',
}: OneClickBookingPageProps) {
  const { t } = useTranslation();
  const planner = useOneClickBooking(defaultMode);
  const { catalog, details, plan, review, step } = planner;

  if (step === 4 && review.receipt) {
    return (
      <StoreLayout>
        <Page>
          <Receipt booking={review.receipt} onPlanAnother={planner.startOver} />
        </Page>
      </StoreLayout>
    );
  }

  return (
    <StoreLayout>
      <Page>
        <Head>
          <Title>{t('planner.title')}</Title>
          <Lead>{t('planner.lead')}</Lead>
          <StepBar
            current={step}
            canOpen={planner.canOpenStep}
            onOpen={planner.setStep}
          />
        </Head>

        {step === 1 && (
          <ModePicker value={planner.mode} onChange={planner.setMode} />
        )}
        {step === 1 && planner.mode === 'smart' && (
          <PackagesPanel
            catalog={catalog.packages}
            onSelect={planner.selectPackage}
            onPickServices={() => planner.setMode('custom')}
          />
        )}
        {step === 1 && planner.mode === 'custom' && (
          <ServicesPanel
            catalog={catalog.services}
            plan={plan}
            budget={details.budget}
            onUpdateDetail={planner.updateDetail}
            onContinue={() => planner.setStep(2)}
          />
        )}

        {step === 2 && (
          <TwoColumns>
            <DetailsPanel
              details={details}
              selectedAddressId={planner.savedAddress?.id ?? null}
              onSelectAddress={planner.selectSavedAddress}
              onClearAddress={planner.clearSavedAddress}
              onUpdate={planner.updateDetail}
            />
            <DetailsSummary
              selections={plan.selections}
              packageName={plan.smartPackageName}
              total={plan.total}
              advance={plan.advance}
              checking={review.isChecking}
              onBack={() => planner.setStep(1)}
              onCheck={planner.checkAvailability}
            />
          </TwoColumns>
        )}

        {step === 3 && !review.previewData && <LoadingState />}
        {step === 3 && review.previewData && (
          <ReviewPanel
            preview={review.previewData}
            selections={plan.selections}
            details={details}
            isSignedIn={planner.isSignedIn}
            submitting={review.isSubmitting}
            onRemoveItem={planner.removeItem}
            onBack={() => planner.setStep(2)}
            onSubmit={planner.submit}
          />
        )}
      </Page>
    </StoreLayout>
  );
}
