import { useTranslation } from 'react-i18next';
import { EventBar } from '@/components/one-click-booking/event-bar';
import { EventStep } from '@/components/one-click-booking/event-step';
import { ModePicker } from '@/components/one-click-booking/mode-picker';
import { PackagesPanel } from '@/components/one-click-booking/packages-panel';
import { Receipt } from '@/components/one-click-booking/receipt';
import { ReviewPanel } from '@/components/one-click-booking/review-panel';
import { ServicesPanel } from '@/components/one-click-booking/services-panel';
import { StepBar } from '@/components/one-click-booking/step-bar';
import { StoreLayout } from '@/components/storefront/store-layout';
import type { BookingMode } from '@/types/one-click-booking';
import { useOneClickBooking } from './helper';
import { Head, Lead, Page, Question, Title } from './styled';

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
    <StoreLayout explore="categories">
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
          <EventStep
            details={details}
            errors={planner.errors}
            onUpdate={planner.updateDetail}
            onContinue={planner.saveEvent}
          />
        )}

        {step > 1 && (
          <EventBar details={details} onEdit={() => planner.setStep(1)} />
        )}

        {step === 2 && (
          <>
            <Question>{t('planner.modeQuestion')}</Question>
            <ModePicker value={planner.mode} onChange={planner.setMode} />
          </>
        )}
        {step === 2 && planner.mode === 'smart' && (
          <PackagesPanel
            catalog={catalog.packages}
            selectedKey={plan.smartPackageKey}
            onSelect={planner.selectPackage}
            onPickServices={() => planner.setMode('custom')}
          />
        )}
        {step === 2 && planner.mode === 'custom' && (
          <ServicesPanel
            catalog={catalog.services}
            plan={plan}
            budget={details.budget}
            onContinue={() => planner.setStep(3)}
          />
        )}

        {step === 3 && (
          <ReviewPanel
            review={review}
            selections={plan.selections}
            total={plan.total}
            details={details}
            errors={planner.errors}
            isSignedIn={planner.isSignedIn}
            selectedAddressId={planner.savedAddress?.id ?? null}
            onSelectAddress={planner.selectSavedAddress}
            onClearAddress={planner.clearSavedAddress}
            onUpdate={planner.updateDetail}
            onRemoveItem={planner.removeItem}
            onBack={() => planner.setStep(2)}
            onSubmit={planner.submit}
          />
        )}
      </Page>
    </StoreLayout>
  );
}
