import { DatePicker, TimePicker } from 'antd';
import dayjs from 'dayjs';
import { ArrowLeft, ArrowRight, Calendar, MapPin, Users } from 'lucide-react';
import { AddressSelector } from '@/components/addresses';
import type { CustomerAddress } from '@/types';
import { formatPrice } from '@/utils/storefront/pricing';
import {
  EVENT_TYPE_OPTIONS,
  GUEST_COUNT_PRESETS,
  QUICK_CITIES,
} from './constants';
import {
  selectionLineTotal,
  type OneClickEventDetails,
  type OneClickSelection,
} from './helper';
import {
  ButtonRow,
  CardHeading,
  FieldBlock,
  FieldGrid,
  FilterPill,
  NotesArea,
  PanelCard,
  PillGroup,
  PrimaryActionBtn,
  SecondaryActionBtn,
  SidebarCard,
  SubNote,
  TextInput,
  TotalValue,
  TwoColLayout,
} from './styled';

interface EventDetailsPanelProps {
  details: OneClickEventDetails;
  selections: OneClickSelection[];
  smartPackageName: string | null;
  estimatedTotal: number;
  estimatedAdvance: number;
  isChecking: boolean;
  selectedAddressId: string | null;
  onSelectAddress: (address: CustomerAddress) => void;
  onClearAddress: () => void;
  onUpdateField: <K extends keyof OneClickEventDetails>(
    field: K,
    value: OneClickEventDetails[K],
  ) => void;
  onBack: () => void;
  onCheckAvailability: () => void;
}

export function EventDetailsPanel({
  details,
  selections,
  smartPackageName,
  estimatedTotal,
  estimatedAdvance,
  isChecking,
  selectedAddressId,
  onSelectAddress,
  onClearAddress,
  onUpdateField,
  onBack,
  onCheckAvailability,
}: EventDetailsPanelProps) {
  return (
    <TwoColLayout>
      <div style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
        <PanelCard>
          <CardHeading>Event Date, Location &amp; Guest Scale</CardHeading>
          <SubNote style={{ marginBottom: '1rem' }}>
            Tell us about your celebration so EventOk can verify live vendor
            availability and lock your consolidated quote.
          </SubNote>

          <div style={{ marginBottom: '1rem' }}>
            <SubNote style={{ fontWeight: 700, marginBottom: '0.4rem' }}>
              Celebration Type
            </SubNote>
            <PillGroup>
              {EVENT_TYPE_OPTIONS.map(type => (
                <FilterPill
                  key={type}
                  type="button"
                  $active={details.eventType === type}
                  onClick={() => onUpdateField('eventType', type)}
                >
                  {type}
                </FilterPill>
              ))}
            </PillGroup>
          </div>

          <FieldGrid>
            <FieldBlock>
              <span>
                <Calendar
                  size={13}
                  style={{ verticalAlign: 'middle', marginRight: 5 }}
                />
                Event Date *
              </span>
              <DatePicker
                size="large"
                style={{ width: '100%' }}
                format="DD MMM YYYY"
                placeholder="Pick wedding / event date"
                value={details.eventDate ? dayjs(details.eventDate) : null}
                disabledDate={current =>
                  current && current < dayjs().startOf('day')
                }
                onChange={value =>
                  onUpdateField(
                    'eventDate',
                    value ? value.format('YYYY-MM-DD') : '',
                  )
                }
              />
            </FieldBlock>

            <FieldBlock>
              <span>Preferred Start Time</span>
              <TimePicker
                size="large"
                style={{ width: '100%' }}
                format="h:mm A"
                use12Hours
                minuteStep={15}
                placeholder="Optional start time"
                value={
                  details.eventTime ? dayjs(details.eventTime, 'HH:mm') : null
                }
                onChange={value =>
                  onUpdateField('eventTime', value ? value.format('HH:mm') : '')
                }
              />
            </FieldBlock>
          </FieldGrid>

          <div style={{ marginTop: '1rem' }}>
            <AddressSelector
              selectedAddressId={selectedAddressId}
              hasTypedAddress={Boolean(details.venueAddress.trim())}
              prefillDefaults={{
                fullName: details.contactName,
                mobileNumber: details.contactPhone,
                city: details.location,
                pincode: details.pincode,
              }}
              onSelectAddress={onSelectAddress}
              onClearAddress={onClearAddress}
            />
          </div>

          <div style={{ marginTop: '1rem' }}>
            <SubNote style={{ fontWeight: 700, marginBottom: '0.4rem' }}>
              <MapPin
                size={13}
                style={{ verticalAlign: 'middle', marginRight: 4 }}
              />
              Event City / Location *
            </SubNote>
            <PillGroup style={{ marginBottom: '0.55rem' }}>
              {QUICK_CITIES.map(city => (
                <FilterPill
                  key={city}
                  type="button"
                  $active={
                    details.location.trim().toLowerCase() === city.toLowerCase()
                  }
                  onClick={() => onUpdateField('location', city)}
                >
                  {city}
                </FilterPill>
              ))}
            </PillGroup>
            <FieldGrid>
              <TextInput
                value={details.location}
                onChange={e => onUpdateField('location', e.target.value)}
                placeholder="Enter city or locality (e.g. Jaipur, Rajasthan)"
              />
              <TextInput
                value={details.pincode}
                onChange={e => onUpdateField('pincode', e.target.value)}
                placeholder="Pincode (optional)"
                inputMode="numeric"
              />
            </FieldGrid>
          </div>

          <div style={{ marginTop: '1rem' }}>
            <FieldBlock>
              Venue / Lawn / Banquet Name &amp; Area
              <TextInput
                value={details.venueAddress}
                onChange={e => onUpdateField('venueAddress', e.target.value)}
                placeholder="E.g. Heritage Lawn, Tonk Road (or leave blank if booking venue via EventOk)"
              />
            </FieldBlock>
          </div>

          <div style={{ marginTop: '1rem' }}>
            <SubNote style={{ fontWeight: 700, marginBottom: '0.4rem' }}>
              <Users
                size={13}
                style={{ verticalAlign: 'middle', marginRight: 4 }}
              />
              Estimated Guest Count
            </SubNote>
            <PillGroup style={{ marginBottom: '0.55rem' }}>
              {GUEST_COUNT_PRESETS.map(count => (
                <FilterPill
                  key={count}
                  type="button"
                  $active={details.guestCount === count}
                  onClick={() => onUpdateField('guestCount', count)}
                >
                  {count} Guests
                </FilterPill>
              ))}
            </PillGroup>
            <FieldGrid>
              <FieldBlock>
                Exact Guest Count
                <TextInput
                  type="number"
                  min={1}
                  max={50000}
                  value={details.guestCount ?? ''}
                  onChange={e => {
                    const val = e.target.value.trim();
                    onUpdateField(
                      'guestCount',
                      val ? Math.max(1, Number(val)) : null,
                    );
                  }}
                  placeholder="e.g. 300"
                />
              </FieldBlock>
              <FieldBlock>
                Target Budget (₹ optional)
                <TextInput
                  type="number"
                  min={0}
                  step={5000}
                  value={details.budget ?? ''}
                  onChange={e => {
                    const val = e.target.value.trim();
                    onUpdateField(
                      'budget',
                      val ? Math.max(0, Number(val)) : null,
                    );
                  }}
                  placeholder="e.g. 200000"
                />
              </FieldBlock>
            </FieldGrid>
          </div>

          <div style={{ marginTop: '1rem' }}>
            <FieldBlock>
              Special Wedding &amp; Event Requirements
              <NotesArea
                value={details.requirements}
                onChange={e => onUpdateField('requirements', e.target.value)}
                placeholder="Share ceremony schedule, preferred colour palette, veg/Jain catering notes, cold-pyro timing, or stage setup details..."
              />
            </FieldBlock>
          </div>
        </PanelCard>

        <PanelCard>
          <CardHeading>Coordinator Contact Details</CardHeading>
          <SubNote style={{ marginBottom: '0.85rem' }}>
            Used for consolidated EventOk updates and unlocked for verified
            vendors only when confirming your services.
          </SubNote>
          <FieldGrid>
            <FieldBlock>
              Full Name *
              <TextInput
                value={details.contactName}
                onChange={e => onUpdateField('contactName', e.target.value)}
                placeholder="Your full name"
              />
            </FieldBlock>
            <FieldBlock>
              Mobile Number *
              <TextInput
                value={details.contactPhone}
                onChange={e => onUpdateField('contactPhone', e.target.value)}
                placeholder="+91 98..."
                inputMode="tel"
              />
            </FieldBlock>
          </FieldGrid>
          <div style={{ marginTop: '0.85rem' }}>
            <FieldBlock>
              Email Address (optional)
              <TextInput
                type="email"
                value={details.contactEmail}
                onChange={e => onUpdateField('contactEmail', e.target.value)}
                placeholder="you@example.com"
              />
            </FieldBlock>
          </div>
        </PanelCard>
      </div>

      <SidebarCard>
        <CardHeading>
          {smartPackageName || `Selected Plan (${selections.length} items)`}
        </CardHeading>
        <SubNote style={{ marginBottom: '0.9rem' }}>
          All selected services will be verified and bundled into a single
          request.
        </SubNote>

        <div
          style={{
            display: 'flex',
            flexDirection: 'column',
            gap: '0.5rem',
            marginBottom: '1rem',
          }}
        >
          {selections.map(item => (
            <div
              key={item.key}
              style={{
                display: 'flex',
                justifyContent: 'space-between',
                gap: '0.5rem',
                fontSize: '0.83rem',
                paddingBottom: '0.45rem',
                borderBottom: '1px solid var(--color-border)',
              }}
            >
              <div>
                <div style={{ fontWeight: 700 }}>{item.title}</div>
                <SubNote>
                  {item.categoryName}
                  {item.addons.length > 0
                    ? ` · +${item.addons.length} add-on`
                    : ''}
                </SubNote>
              </div>
              <strong style={{ flexShrink: 0 }}>
                {formatPrice(selectionLineTotal(item))}
              </strong>
            </div>
          ))}
        </div>

        <SubNote>Estimated Total</SubNote>
        <TotalValue>{formatPrice(estimatedTotal)}</TotalValue>
        <SubNote style={{ marginBottom: '1rem' }}>
          20% Booking Advance: {formatPrice(estimatedAdvance)}
        </SubNote>

        <ButtonRow style={{ flexDirection: 'column' }}>
          <PrimaryActionBtn
            type="button"
            disabled={isChecking}
            onClick={onCheckAvailability}
            style={{ width: '100%' }}
          >
            {isChecking
              ? 'Verifying Availability…'
              : 'Verify Availability & Review Request'}
            <ArrowRight size={16} />
          </PrimaryActionBtn>
          <SecondaryActionBtn
            type="button"
            onClick={onBack}
            style={{ width: '100%' }}
          >
            <ArrowLeft size={15} />
            Back to Services
          </SecondaryActionBtn>
        </ButtonRow>
      </SidebarCard>
    </TwoColLayout>
  );
}
