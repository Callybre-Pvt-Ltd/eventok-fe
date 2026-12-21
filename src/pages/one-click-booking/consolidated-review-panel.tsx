import dayjs from 'dayjs';
import {
  AlertTriangle,
  ArrowLeft,
  CheckCircle2,
  Clock,
  ShieldCheck,
  Sparkles,
  Trash2,
} from 'lucide-react';
import type { ConsolidatedPreviewResponse } from '@/types';
import { formatPrice } from '@/utils/storefront/pricing';
import type { OneClickEventDetails, OneClickSelection } from './helper';
import {
  AvailabilityBadge,
  ButtonRow,
  CardHeading,
  MiniThumb,
  MiniThumbFallback,
  PanelCard,
  PrimaryActionBtn,
  SecondaryActionBtn,
  SidebarCard,
  StatusBanner,
  SubNote,
  SummaryLineRow,
  TotalValue,
  TwoColLayout,
} from './styled';

interface ConsolidatedReviewPanelProps {
  preview: ConsolidatedPreviewResponse;
  selections: OneClickSelection[];
  details: OneClickEventDetails;
  isSignedIn: boolean;
  isSubmitting: boolean;
  onRemoveItem: (itemId: string) => void;
  onBack: () => void;
  onSubmit: () => void;
}

export function ConsolidatedReviewPanel({
  preview,
  selections,
  details,
  isSignedIn,
  isSubmitting,
  onRemoveItem,
  onBack,
  onSubmit,
}: ConsolidatedReviewPanelProps) {
  const hasUnbookable = preview.items.some(item => !item.is_bookable);
  const bannerTone = hasUnbookable
    ? 'danger'
    : preview.all_available
    ? 'positive'
    : 'warning';

  const BannerIcon = hasUnbookable
    ? AlertTriangle
    : preview.all_available
    ? CheckCircle2
    : Clock;

  return (
    <>
      <StatusBanner $tone={bannerTone}>
        <BannerIcon size={20} style={{ flexShrink: 0, marginTop: 2 }} />
        <div>
          <strong style={{ display: 'block', fontSize: '0.95rem' }}>
            {preview.all_available
              ? 'Availability Verified Across Selected Services'
              : hasUnbookable
              ? 'Action Needed Before Submitting'
              : 'Consolidated Request Ready — Vendor Confirmation Included'}
          </strong>
          <SubNote style={{ marginTop: 2 }}>{preview.summary_message}</SubNote>
        </div>
      </StatusBanner>

      <TwoColLayout>
        <div
          style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem' }}
        >
          <PanelCard>
            <CardHeading>
              Consolidated Service &amp; Availability Matrix
            </CardHeading>
            <SubNote style={{ marginBottom: '1rem' }}>
              Coordinated across {preview.vendor_partner_count} verified EventOk{' '}
              {preview.vendor_partner_count === 1 ? 'partner' : 'partners'} — no
              separate vendor calls needed.
            </SubNote>

            <div
              style={{
                display: 'flex',
                flexDirection: 'column',
                gap: '0.85rem',
              }}
            >
              {preview.items.map(item => {
                const matchedSelection = selections.find(
                  sel => sel.id === item.item_id,
                );
                return (
                  <div
                    key={item.item_id}
                    style={{
                      display: 'flex',
                      flexWrap: 'wrap',
                      alignItems: 'center',
                      justifyContent: 'space-between',
                      gap: '0.75rem',
                      padding: '0.85rem',
                      borderRadius: '0.85rem',
                      border: '1px solid var(--color-border)',
                      background: 'var(--color-bg-alt)',
                    }}
                  >
                    <div
                      style={{
                        display: 'flex',
                        alignItems: 'center',
                        gap: '0.75rem',
                        flex: '1 1 240px',
                        minWidth: 0,
                      }}
                    >
                      {item.image_url ? (
                        <MiniThumb
                          src={item.image_url}
                          alt={item.title}
                          loading="lazy"
                        />
                      ) : (
                        <MiniThumbFallback>
                          {item.title.slice(0, 2).toUpperCase()}
                        </MiniThumbFallback>
                      )}
                      <div style={{ minWidth: 0 }}>
                        <div style={{ fontWeight: 800, fontSize: '0.9rem' }}>
                          {item.title}
                        </div>
                        <SubNote>
                          {item.category_name || item.item_type}
                        </SubNote>
                        {matchedSelection?.addons.length ? (
                          <SubNote>
                            Add-ons:{' '}
                            {matchedSelection.addons
                              .map(a => a.name)
                              .join(', ')}
                          </SubNote>
                        ) : null}
                        {matchedSelection?.notes ? (
                          <SubNote>Note: {matchedSelection.notes}</SubNote>
                        ) : null}
                      </div>
                    </div>

                    <div
                      style={{
                        display: 'flex',
                        flexDirection: 'column',
                        alignItems: 'flex-end',
                        gap: '0.35rem',
                      }}
                    >
                      <AvailabilityBadge $status={item.availability_status}>
                        {item.availability_status === 'AVAILABLE'
                          ? 'Available'
                          : item.availability_status === 'ON_REQUEST'
                          ? 'On Request'
                          : 'Unavailable'}
                      </AvailabilityBadge>
                      <strong style={{ fontSize: '0.95rem' }}>
                        {formatPrice(Number(item.line_total) || 0)}
                      </strong>
                      <SubNote
                        style={{ textAlign: 'right', maxWidth: '18rem' }}
                      >
                        {item.availability_reason}
                      </SubNote>
                      {!item.is_bookable && (
                        <button
                          type="button"
                          onClick={() => onRemoveItem(item.item_id)}
                          style={{
                            display: 'inline-flex',
                            alignItems: 'center',
                            gap: 4,
                            border: 'none',
                            background: 'transparent',
                            color: '#DC2626',
                            fontSize: '0.75rem',
                            fontWeight: 700,
                            cursor: 'pointer',
                          }}
                        >
                          <Trash2 size={13} />
                          Remove unavailable item
                        </button>
                      )}
                    </div>
                  </div>
                );
              })}
            </div>
          </PanelCard>

          <PanelCard>
            <CardHeading>Event Details Brief Sent With Request</CardHeading>
            <SummaryLineRow>
              <SubNote>Celebration Type</SubNote>
              <strong>{details.eventType}</strong>
            </SummaryLineRow>
            <SummaryLineRow>
              <SubNote>Date &amp; Time</SubNote>
              <strong>
                {details.eventDate
                  ? dayjs(details.eventDate).format('DD MMM YYYY')
                  : '—'}
                {details.eventTime ? ` at ${details.eventTime}` : ''}
              </strong>
            </SummaryLineRow>
            <SummaryLineRow>
              <SubNote>Location / Venue</SubNote>
              <strong>
                {[details.venueAddress, details.location, details.pincode]
                  .filter(Boolean)
                  .join(', ')}
              </strong>
            </SummaryLineRow>
            <SummaryLineRow>
              <SubNote>Estimated Guest Count</SubNote>
              <strong>
                {details.guestCount
                  ? `${details.guestCount} Guests`
                  : 'Flexible'}
              </strong>
            </SummaryLineRow>
            {details.requirements && (
              <div
                style={{
                  marginTop: '0.5rem',
                  padding: '0.65rem 0.85rem',
                  borderRadius: '0.65rem',
                  background: 'var(--color-bg-alt)',
                  fontSize: '0.82rem',
                }}
              >
                <SubNote style={{ fontWeight: 700, marginBottom: 2 }}>
                  Requirements:
                </SubNote>
                {details.requirements}
              </div>
            )}
          </PanelCard>
        </div>

        <SidebarCard>
          <CardHeading>Consolidated Cost Estimate</CardHeading>
          <SummaryLineRow>
            <SubNote>Services Selected</SubNote>
            <strong>{preview.items.length}</strong>
          </SummaryLineRow>
          <SummaryLineRow>
            <SubNote>Vendor Teams Coordinated</SubNote>
            <strong>{preview.vendor_partner_count}</strong>
          </SummaryLineRow>

          <div
            style={{
              borderTop: '1px solid var(--color-border)',
              marginTop: '0.65rem',
              paddingTop: '0.8rem',
            }}
          >
            <SubNote>Total Estimated Quote</SubNote>
            <TotalValue>
              {formatPrice(Number(preview.estimated_total) || 0)}
            </TotalValue>
            <SummaryLineRow>
              <SubNote>Booking Advance (20%)</SubNote>
              <strong>
                {formatPrice(Number(preview.advance_amount) || 0)}
              </strong>
            </SummaryLineRow>
            <SummaryLineRow>
              <SubNote>Balance on Event Day</SubNote>
              <strong>
                {formatPrice(Number(preview.balance_amount) || 0)}
              </strong>
            </SummaryLineRow>
          </div>

          <div
            style={{
              display: 'flex',
              alignItems: 'flex-start',
              gap: '0.5rem',
              margin: '0.9rem 0 1.1rem',
              padding: '0.7rem',
              borderRadius: '0.65rem',
              background: 'var(--color-bg-tint)',
              fontSize: '0.76rem',
              lineHeight: 1.45,
              color: 'var(--color-text-secondary)',
            }}
          >
            <ShieldCheck
              size={16}
              color="var(--color-primary)"
              style={{ flexShrink: 0, marginTop: 2 }}
            />
            <span>
              One consolidated submission sends instant availability requests to
              all selected vendors. Vendor contact details unlock automatically
              as each partner confirms.
            </span>
          </div>

          <ButtonRow style={{ flexDirection: 'column' }}>
            <PrimaryActionBtn
              type="button"
              disabled={isSubmitting || hasUnbookable}
              onClick={onSubmit}
              style={{ width: '100%' }}
            >
              <Sparkles size={16} />
              {isSubmitting
                ? 'Submitting One-Click Request…'
                : isSignedIn
                ? 'Submit Consolidated Booking Request'
                : 'Sign In to Submit One-Click Request'}
            </PrimaryActionBtn>
            <SecondaryActionBtn
              type="button"
              onClick={onBack}
              style={{ width: '100%' }}
            >
              <ArrowLeft size={15} />
              Edit Event Details
            </SecondaryActionBtn>
          </ButtonRow>
        </SidebarCard>
      </TwoColLayout>
    </>
  );
}
