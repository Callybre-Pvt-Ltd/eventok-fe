import {
  ArrowRight,
  Check,
  SlidersHorizontal,
  Sparkles,
  Users,
} from 'lucide-react';
import { EmptyState } from '@/components/global/empty-state';
import { LoadingState } from '@/components/global/loading-state';
import type { SmartPackage } from '@/types';
import { formatPrice } from '@/utils/storefront/pricing';
import { BUDGET_PRESETS } from './constants';
import {
  ButtonRow,
  FilterPill,
  FilterStrip,
  GuestsTag,
  MiniThumb,
  MiniThumbFallback,
  PillGroup,
  PriceSummaryRow,
  PrimaryActionBtn,
  SecondaryActionBtn,
  SmartCard,
  SmartCardHead,
  SmartDesc,
  SmartFoot,
  SmartGrid,
  SmartServiceInfo,
  SmartServicePrice,
  SmartServiceRow,
  SmartServiceSlot,
  SmartServiceTitle,
  SmartServicesList,
  SmartTitle,
  SmartTopRow,
  SubNote,
  TierBadge,
  TotalValue,
} from './styled';

interface SmartPackagesPanelProps {
  packages: SmartPackage[];
  isLoading: boolean;
  tierFilter: string;
  onTierChange: (tier: string) => void;
  budgetFilter: string;
  onBudgetChange: (budgetId: string) => void;
  onSelect: (pkg: SmartPackage, customize?: boolean) => void;
  onSwitchToCustom: () => void;
}

const TIER_FILTERS = [
  { id: 'all', label: 'All Smart Packages' },
  { id: 'essential', label: 'Essential' },
  { id: 'classic', label: 'Complete Wedding' },
  { id: 'royal', label: 'Royal Gala' },
  { id: 'vendor_bundle', label: 'Partner Bundles' },
] as const;

export function SmartPackagesPanel({
  packages,
  isLoading,
  tierFilter,
  onTierChange,
  budgetFilter,
  onBudgetChange,
  onSelect,
  onSwitchToCustom,
}: SmartPackagesPanelProps) {
  if (isLoading) return <LoadingState />;

  return (
    <>
      <FilterStrip>
        <PillGroup>
          {TIER_FILTERS.map(filter => (
            <FilterPill
              key={filter.id}
              type="button"
              $active={tierFilter === filter.id}
              onClick={() => onTierChange(filter.id)}
            >
              {filter.label}
            </FilterPill>
          ))}
        </PillGroup>

        <PillGroup>
          {BUDGET_PRESETS.map(preset => (
            <FilterPill
              key={preset.id}
              type="button"
              $active={budgetFilter === preset.id}
              onClick={() => onBudgetChange(preset.id)}
            >
              {preset.label}
            </FilterPill>
          ))}
        </PillGroup>
      </FilterStrip>

      {packages.length === 0 ? (
        <EmptyState
          description="No pre-designed Quick Smart Packages match this budget yet. Try Customize Event to pick individual services directly."
          action={
            <PrimaryActionBtn type="button" onClick={onSwitchToCustom}>
              <SlidersHorizontal size={16} />
              Open Customize Event
            </PrimaryActionBtn>
          }
        />
      ) : (
        <SmartGrid>
          {packages.map(pkg => {
            const total = Number(pkg.estimated_total) || 0;
            const advance = Number(pkg.advance_amount) || 0;
            const savings = Number(pkg.savings) || 0;

            return (
              <SmartCard key={pkg.key}>
                <div>
                  <SmartCardHead>
                    <SmartTopRow>
                      <TierBadge>
                        <Sparkles size={12} />
                        {pkg.badge}
                      </TierBadge>
                      <GuestsTag>
                        <Users
                          size={12}
                          style={{ verticalAlign: 'middle', marginRight: 4 }}
                        />
                        {pkg.recommended_guests}
                      </GuestsTag>
                    </SmartTopRow>
                    <SmartTitle>{pkg.name}</SmartTitle>
                    <SmartDesc>{pkg.description}</SmartDesc>
                  </SmartCardHead>

                  <SmartServicesList>
                    {pkg.services.map(service => (
                      <SmartServiceRow key={service.service_id}>
                        {service.image_url ? (
                          <MiniThumb
                            src={service.image_url}
                            alt={service.title}
                            loading="lazy"
                          />
                        ) : (
                          <MiniThumbFallback>
                            {service.slot_label.slice(0, 2).toUpperCase()}
                          </MiniThumbFallback>
                        )}
                        <SmartServiceInfo>
                          <SmartServiceTitle>{service.title}</SmartServiceTitle>
                          <SmartServiceSlot>
                            {service.slot_label}
                            {service.category_name &&
                            service.category_name !== service.slot_label
                              ? ` · ${service.category_name}`
                              : ''}
                          </SmartServiceSlot>
                        </SmartServiceInfo>
                        <SmartServicePrice>
                          {formatPrice(Number(service.customer_price) || 0)}
                        </SmartServicePrice>
                      </SmartServiceRow>
                    ))}
                  </SmartServicesList>
                </div>

                <SmartFoot>
                  <PriceSummaryRow>
                    <div>
                      <SubNote>
                        Estimated Package Total ({pkg.services.length}{' '}
                        {pkg.services.length === 1 ? 'service' : 'services'} ·{' '}
                        {pkg.vendor_partner_count} verified partner
                        {pkg.vendor_partner_count === 1 ? '' : 's'})
                      </SubNote>
                      <TotalValue>{formatPrice(total)}</TotalValue>
                    </div>
                    <div style={{ textAlign: 'right' }}>
                      <SubNote>20% Advance Deposit</SubNote>
                      <strong style={{ fontSize: '0.95rem' }}>
                        {formatPrice(advance)}
                      </strong>
                      {savings > 0 && (
                        <div
                          style={{
                            fontSize: '0.72rem',
                            fontWeight: 700,
                            color: '#16A34A',
                          }}
                        >
                          Save {formatPrice(savings)}
                        </div>
                      )}
                    </div>
                  </PriceSummaryRow>

                  <ButtonRow>
                    <PrimaryActionBtn
                      type="button"
                      onClick={() => onSelect(pkg, false)}
                    >
                      <Check size={16} />
                      One-Click Select
                      <ArrowRight size={15} />
                    </PrimaryActionBtn>
                    <SecondaryActionBtn
                      type="button"
                      onClick={() => onSelect(pkg, true)}
                    >
                      <SlidersHorizontal size={15} />
                      Customize Items
                    </SecondaryActionBtn>
                  </ButtonRow>
                </SmartFoot>
              </SmartCard>
            );
          })}
        </SmartGrid>
      )}
    </>
  );
}
