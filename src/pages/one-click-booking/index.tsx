import dayjs from 'dayjs';
import {
  CheckCircle2,
  PackageCheck,
  SlidersHorizontal,
  Sparkles,
} from 'lucide-react';
import { Link } from 'react-router-dom';
import { ErrorState } from '@/components/global/error-state';
import { LoadingState } from '@/components/global/loading-state';
import { StoreLayout } from '@/components/storefront/store-layout';
import { ROUTES } from '@/constants/routes';
import { formatPrice } from '@/utils/storefront/pricing';
import { ConsolidatedReviewPanel } from './consolidated-review-panel';
import { type BookingMode, type WizardStep } from './constants';
import { CustomizeEventPanel } from './customize-event-panel';
import { EventDetailsPanel } from './event-details-panel';
import { useOneClickBooking } from './helper';
import { SmartPackagesPanel } from './smart-packages-panel';
import {
  ButtonRow,
  Container,
  ContentWrap,
  Eyebrow,
  HeroBand,
  HeroLead,
  HeroTitle,
  ModeCard,
  ModeDesc,
  ModeGrid,
  ModeIconBox,
  ModeTitle,
  PageShell,
  PrimaryActionBtn,
  ReceiptWrap,
  ReferenceCodeBox,
  SecondaryActionBtn,
  StepBar,
  StepBtn,
  StepHint,
  StepIndex,
  StepName,
  StepTextWrap,
  SubNote,
  SummaryLineRow,
} from './styled';

interface OneClickBookingPageProps {
  defaultMode?: BookingMode;
}

const STEPS: readonly { step: WizardStep; title: string; hint: string }[] = [
  {
    step: 1,
    title: 'Choose Services',
    hint: 'Quick Smart Package or Customize Event',
  },
  {
    step: 2,
    title: 'Event Details',
    hint: 'Date, location, guests & requirements',
  },
  {
    step: 3,
    title: 'Availability & Request',
    hint: 'Estimated price & one-click confirm',
  },
];

export default function OneClickBookingPage({
  defaultMode = 'smart',
}: OneClickBookingPageProps) {
  const planner = useOneClickBooking(defaultMode);

  if (planner.step === 4 && planner.receipt) {
    const rec = planner.receipt;
    return (
      <StoreLayout>
        <PageShell>
          <ContentWrap>
            <ReceiptWrap>
              <CheckCircle2
                size={46}
                color="#16A34A"
                style={{ margin: '0 auto' }}
              />
              <HeroTitle style={{ marginTop: '0.85rem' }}>
                One-Click Booking Request Submitted
              </HeroTitle>
              <HeroLead style={{ margin: '0.35rem auto 0' }}>
                Your {rec.event_type.toLowerCase()} plan for{' '}
                <strong>{dayjs(rec.event_date).format('DD MMM YYYY')}</strong>{' '}
                in <strong>{rec.location}</strong> has been sent to all selected
                verified EventOk vendors simultaneously.
              </HeroLead>

              <ReferenceCodeBox>{rec.reference_code}</ReferenceCodeBox>

              <div
                style={{
                  textAlign: 'left',
                  margin: '1rem 0 1.35rem',
                  padding: '1rem',
                  borderRadius: '0.85rem',
                  border: '1px solid var(--color-border)',
                  background: 'var(--color-bg-alt)',
                }}
              >
                <SummaryLineRow>
                  <SubNote>Services Coordinated</SubNote>
                  <strong>{rec.total_items} services in 1 request</strong>
                </SummaryLineRow>
                <SummaryLineRow>
                  <SubNote>Estimated Total</SubNote>
                  <strong>{formatPrice(Number(rec.total_amount) || 0)}</strong>
                </SummaryLineRow>
                <SummaryLineRow>
                  <SubNote>Advance Deposit (on confirmation)</SubNote>
                  <strong>
                    {formatPrice(Number(rec.advance_amount) || 0)}
                  </strong>
                </SummaryLineRow>

                <div
                  style={{
                    borderTop: '1px solid var(--color-border)',
                    marginTop: '0.65rem',
                    paddingTop: '0.65rem',
                    display: 'flex',
                    flexDirection: 'column',
                    gap: '0.4rem',
                  }}
                >
                  {rec.items.map(item => (
                    <SummaryLineRow key={item.booking_id}>
                      <span style={{ fontSize: '0.84rem', fontWeight: 700 }}>
                        {item.item_title}
                      </span>
                      <SubNote>{item.availability_label}</SubNote>
                    </SummaryLineRow>
                  ))}
                </div>
              </div>

              <ButtonRow style={{ justifyContent: 'center' }}>
                <Link
                  to={ROUTES.CUSTOMER_BOOKINGS}
                  style={{ textDecoration: 'none' }}
                >
                  <PrimaryActionBtn as="span">
                    Track Consolidated Request in My Bookings
                  </PrimaryActionBtn>
                </Link>
                <SecondaryActionBtn
                  type="button"
                  onClick={planner.resetPlanner}
                >
                  Plan Another Event
                </SecondaryActionBtn>
              </ButtonRow>
            </ReceiptWrap>
          </ContentWrap>
        </PageShell>
      </StoreLayout>
    );
  }

  return (
    <StoreLayout>
      <PageShell>
        <HeroBand>
          <Container>
            <Eyebrow>
              <Sparkles size={13} />
              One-Click Booking · Unified Celebration Hub
            </Eyebrow>
            <HeroTitle>
              Plan Your Entire Wedding &amp; Event in One Request
            </HeroTitle>
            <HeroLead>
              Skip contacting dozens of vendors separately. Choose a
              pre-designed <strong>Quick Smart Package</strong> or switch to{' '}
              <strong>Customize Event</strong> to select Venue, Stage, Decor,
              Catering, Photography, DJ &amp; Wedding Entry with live
              availability and estimated pricing.
            </HeroLead>

            <StepBar>
              {STEPS.map(item => {
                const active = planner.step === item.step;
                const done = planner.step > item.step;
                const canJump =
                  item.step === 1 ||
                  (item.step === 2 && planner.selections.length > 0) ||
                  (item.step === 3 && Boolean(planner.previewData));

                return (
                  <li key={item.step}>
                    <StepBtn
                      type="button"
                      $active={active}
                      $done={done}
                      disabled={!canJump && !active}
                      onClick={() => canJump && planner.setStep(item.step)}
                    >
                      <StepIndex $active={active} $done={done}>
                        {done ? '✓' : item.step}
                      </StepIndex>
                      <StepTextWrap>
                        <StepName>{item.title}</StepName>
                        <StepHint>{item.hint}</StepHint>
                      </StepTextWrap>
                    </StepBtn>
                  </li>
                );
              })}
            </StepBar>
          </Container>
        </HeroBand>

        <ContentWrap>
          {planner.step === 1 && (
            <>
              <ModeGrid>
                <ModeCard
                  type="button"
                  $active={planner.mode === 'smart'}
                  onClick={() => planner.setMode('smart')}
                >
                  <ModeIconBox $active={planner.mode === 'smart'}>
                    <PackageCheck size={20} />
                  </ModeIconBox>
                  <div>
                    <ModeTitle>Quick Smart Package</ModeTitle>
                    <ModeDesc>
                      Pre-designed wedding packages bundling verified services —
                      select &amp; request the whole wedding in one click.
                    </ModeDesc>
                  </div>
                </ModeCard>

                <ModeCard
                  type="button"
                  $active={planner.mode === 'custom'}
                  onClick={() => planner.setMode('custom')}
                >
                  <ModeIconBox $active={planner.mode === 'custom'}>
                    <SlidersHorizontal size={20} />
                  </ModeIconBox>
                  <div>
                    <ModeTitle>Customize Event</ModeTitle>
                    <ModeDesc>
                      Individually pick &amp; personalize Venue, Stage,
                      Decoration, Catering, Photography, DJ &amp; Wedding Entry
                      to fit your budget.
                    </ModeDesc>
                  </div>
                </ModeCard>
              </ModeGrid>

              {planner.mode === 'smart' && planner.smartPackagesFailed ? (
                <ErrorState onRetry={planner.retrySmartPackages} />
              ) : planner.mode === 'custom' && planner.servicesFailed ? (
                <ErrorState onRetry={planner.retryServices} />
              ) : planner.mode === 'smart' ? (
                <SmartPackagesPanel
                  packages={planner.smartPackages}
                  isLoading={planner.smartPackagesLoading}
                  tierFilter={planner.smartTierFilter}
                  onTierChange={planner.setSmartTierFilter}
                  budgetFilter={planner.smartBudgetFilter}
                  onBudgetChange={planner.setSmartBudgetFilter}
                  onSelect={planner.selectSmartPackage}
                  onSwitchToCustom={() => planner.setMode('custom')}
                />
              ) : (
                <CustomizeEventPanel
                  services={planner.catalogServices}
                  isLoading={planner.servicesLoading}
                  activeTrack={planner.activeTrack}
                  onTrackChange={planner.setActiveTrack}
                  trackCounts={planner.trackSelectionCounts}
                  searchTerm={planner.searchTerm}
                  onSearchChange={planner.setSearchTerm}
                  budgetId={planner.customBudgetId}
                  onBudgetChange={planner.setCustomBudgetId}
                  targetBudget={planner.details.budget}
                  onTargetBudgetChange={val =>
                    planner.updateDetail('budget', val)
                  }
                  selections={planner.selections}
                  estimatedTotal={planner.estimatedTotal}
                  estimatedAdvance={planner.estimatedAdvance}
                  onToggleService={planner.toggleService}
                  onRemoveSelection={planner.removeSelection}
                  expandedServiceId={planner.expandedServiceId}
                  onToggleExpand={planner.setExpandedServiceId}
                  addonsCache={planner.addonsCache}
                  onLoadAddons={planner.loadAddonsForService}
                  onToggleAddon={planner.toggleItemAddon}
                  onNotesChange={planner.setItemNotes}
                  onContinue={() => planner.setStep(2)}
                />
              )}
            </>
          )}

          {planner.step === 2 && (
            <EventDetailsPanel
              details={planner.details}
              selections={planner.selections}
              smartPackageName={planner.smartPackageName}
              estimatedTotal={planner.estimatedTotal}
              estimatedAdvance={planner.estimatedAdvance}
              isChecking={planner.isCheckingAvailability}
              selectedAddressId={planner.selectedAddressId}
              onSelectAddress={planner.selectSavedAddress}
              onClearAddress={planner.clearSavedAddress}
              onUpdateField={planner.updateDetail}
              onBack={() => planner.setStep(1)}
              onCheckAvailability={planner.validateAndCheckAvailability}
            />
          )}

          {planner.step === 3 && !planner.previewData && <LoadingState />}
          {planner.step === 3 && planner.previewData && (
            <ConsolidatedReviewPanel
              preview={planner.previewData}
              selections={planner.selections}
              details={planner.details}
              isSignedIn={planner.isSignedIn}
              isSubmitting={planner.isSubmitting}
              onRemoveItem={planner.removeAndRepreview}
              onBack={() => planner.setStep(2)}
              onSubmit={planner.submitConsolidated}
            />
          )}
        </ContentWrap>
      </PageShell>
    </StoreLayout>
  );
}
