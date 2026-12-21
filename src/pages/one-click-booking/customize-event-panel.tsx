import {
  ArrowRight,
  Check,
  ChevronDown,
  ChevronUp,
  Plus,
  Search,
  Sparkles,
  Trash2,
} from 'lucide-react';
import { EmptyState } from '@/components/global/empty-state';
import { LoadingState } from '@/components/global/loading-state';
import type { ApiServiceAddon } from '@/services/marketplaceService';
import type { CatalogService } from '@/types/catalog';
import { formatPrice } from '@/utils/storefront/pricing';
import { BUDGET_PRESETS, WEDDING_CUSTOMIZE_TRACKS } from './constants';
import { selectionLineTotal, type OneClickSelection } from './helper';
import {
  BudgetProgressFill,
  BudgetProgressTrack,
  CategoryFloatPill,
  CountBadge,
  FilterPill,
  FilterStrip,
  InclusionChip,
  InclusionsMini,
  MobileContinueBar,
  PersonalizeBox,
  PillGroup,
  PrimaryActionBtn,
  SecondaryActionBtn,
  SelectedFloatPill,
  ServiceCardBody,
  ServiceCardDesc,
  ServiceCardMedia,
  ServiceCardTitle,
  ServicePickCard,
  ServicesCatalogGrid,
  SidebarCard,
  SubNote,
  TextInput,
  TotalValue,
  TrackButton,
  TrackScroller,
  TwoColLayout,
} from './styled';

interface CustomizeEventPanelProps {
  services: CatalogService[];
  isLoading: boolean;
  activeTrack: string;
  onTrackChange: (trackId: string) => void;
  trackCounts: Record<string, number>;
  searchTerm: string;
  onSearchChange: (value: string) => void;
  budgetId: string;
  onBudgetChange: (id: string) => void;
  targetBudget: number | null;
  onTargetBudgetChange: (budget: number | null) => void;
  selections: OneClickSelection[];
  estimatedTotal: number;
  estimatedAdvance: number;
  onToggleService: (service: CatalogService) => void;
  onRemoveSelection: (key: string) => void;
  expandedServiceId: string | null;
  onToggleExpand: (id: string | null) => void;
  addonsCache: Record<string, ApiServiceAddon[]>;
  onLoadAddons: (serviceId: string) => void;
  onToggleAddon: (serviceId: string, addon: ApiServiceAddon) => void;
  onNotesChange: (key: string, notes: string) => void;
  onContinue: () => void;
}

export function CustomizeEventPanel({
  services,
  isLoading,
  activeTrack,
  onTrackChange,
  trackCounts,
  searchTerm,
  onSearchChange,
  budgetId,
  onBudgetChange,
  targetBudget,
  onTargetBudgetChange,
  selections,
  estimatedTotal,
  estimatedAdvance,
  onToggleService,
  onRemoveSelection,
  expandedServiceId,
  onToggleExpand,
  addonsCache,
  onLoadAddons,
  onToggleAddon,
  onNotesChange,
  onContinue,
}: CustomizeEventPanelProps) {
  const budgetPct =
    targetBudget && targetBudget > 0
      ? Math.round((estimatedTotal / targetBudget) * 100)
      : 0;
  const overBudget = Boolean(
    targetBudget && targetBudget > 0 && estimatedTotal > targetBudget,
  );

  return (
    <>
      {/* 7 Wedding Category Tracks + All */}
      <TrackScroller aria-label="Event service categories">
        {WEDDING_CUSTOMIZE_TRACKS.map(track => {
          const count = trackCounts[track.id] ?? 0;
          return (
            <TrackButton
              key={track.id}
              type="button"
              $active={activeTrack === track.id}
              onClick={() => onTrackChange(track.id)}
            >
              <span>{track.label}</span>
              <CountBadge $filled={track.id !== 'all' && count > 0}>
                {count}
              </CountBadge>
            </TrackButton>
          );
        })}
      </TrackScroller>

      {/* Search & Budget Controls */}
      <FilterStrip>
        <div
          style={{
            position: 'relative',
            flex: '1 1 240px',
            minWidth: 0,
          }}
        >
          <Search
            size={15}
            style={{
              position: 'absolute',
              left: 12,
              top: '50%',
              transform: 'translateY(-50%)',
              color: 'var(--color-text-secondary)',
            }}
          />
          <TextInput
            value={searchTerm}
            onChange={e => onSearchChange(e.target.value)}
            placeholder="Search mandap, stage, catering, DJ, photography..."
            style={{ paddingLeft: '2.2rem' }}
          />
        </div>

        <PillGroup>
          {BUDGET_PRESETS.map(preset => (
            <FilterPill
              key={preset.id}
              type="button"
              $active={budgetId === preset.id}
              onClick={() => onBudgetChange(preset.id)}
            >
              {preset.label}
            </FilterPill>
          ))}
        </PillGroup>
      </FilterStrip>

      <TwoColLayout>
        <div>
          {isLoading ? (
            <LoadingState />
          ) : services.length === 0 ? (
            <EmptyState description="No services match this category or budget filter yet. Switch track or clear filters to see more." />
          ) : (
            <ServicesCatalogGrid>
              {services.map(service => {
                const picked = selections.find(
                  item => item.itemType === 'service' && item.id === service.id,
                );
                const isSelected = Boolean(picked);
                const isExpanded = expandedServiceId === service.id;
                const serviceAddons = addonsCache[service.id] ?? [];

                return (
                  <ServicePickCard key={service.id} $selected={isSelected}>
                    <ServiceCardMedia>
                      {service.images[0] ? (
                        <img
                          src={service.images[0]}
                          alt={service.title}
                          loading="lazy"
                        />
                      ) : (
                        <div
                          style={{
                            width: '100%',
                            height: '100%',
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'center',
                            color: 'var(--color-primary)',
                            fontWeight: 800,
                            fontSize: '1.25rem',
                          }}
                        >
                          {service.title.slice(0, 2).toUpperCase()}
                        </div>
                      )}
                      <CategoryFloatPill>
                        {service.tags[0] || 'Event Service'}
                      </CategoryFloatPill>
                      {isSelected && (
                        <SelectedFloatPill>
                          <Check size={12} />
                          Selected
                        </SelectedFloatPill>
                      )}
                    </ServiceCardMedia>

                    <ServiceCardBody>
                      <ServiceCardTitle>{service.title}</ServiceCardTitle>
                      {service.description && (
                        <ServiceCardDesc>{service.description}</ServiceCardDesc>
                      )}

                      {service.whatsIncluded.length > 0 && (
                        <InclusionsMini>
                          {service.whatsIncluded.slice(0, 3).map(inc => (
                            <InclusionChip key={inc.label}>
                              {inc.label}
                            </InclusionChip>
                          ))}
                        </InclusionsMini>
                      )}

                      <div
                        style={{
                          display: 'flex',
                          alignItems: 'center',
                          justifyContent: 'space-between',
                          gap: '0.5rem',
                          marginTop: 'auto',
                          paddingTop: '0.45rem',
                        }}
                      >
                        <div>
                          <div
                            style={{
                              fontWeight: 800,
                              fontSize: '1.05rem',
                              color: 'var(--color-text)',
                            }}
                          >
                            {formatPrice(service.price)}
                          </div>
                          <SubNote>
                            {formatPrice(service.bookingAmount)} booking deposit
                          </SubNote>
                        </div>

                        <div style={{ display: 'flex', gap: '0.4rem' }}>
                          {isSelected ? (
                            <SecondaryActionBtn
                              type="button"
                              onClick={() => onToggleService(service)}
                              style={{ padding: '0.45rem 0.9rem' }}
                            >
                              Remove
                            </SecondaryActionBtn>
                          ) : (
                            <PrimaryActionBtn
                              type="button"
                              onClick={() => onToggleService(service)}
                              style={{
                                minWidth: 'unset',
                                padding: '0.45rem 0.95rem',
                              }}
                            >
                              <Plus size={15} />
                              Select
                            </PrimaryActionBtn>
                          )}
                        </div>
                      </div>

                      {picked && (
                        <>
                          <button
                            type="button"
                            onClick={() => {
                              if (!isExpanded) {
                                onLoadAddons(service.id);
                                onToggleExpand(service.id);
                              } else {
                                onToggleExpand(null);
                              }
                            }}
                            style={{
                              display: 'inline-flex',
                              alignItems: 'center',
                              justifyContent: 'space-between',
                              width: '100%',
                              marginTop: '0.35rem',
                              padding: '0.45rem 0.65rem',
                              borderRadius: '0.5rem',
                              border: '1px solid var(--color-border)',
                              background: 'var(--color-bg-alt)',
                              color: 'var(--color-text)',
                              fontSize: '0.78rem',
                              fontWeight: 700,
                              cursor: 'pointer',
                            }}
                          >
                            <span
                              style={{
                                display: 'inline-flex',
                                alignItems: 'center',
                                gap: '0.35rem',
                              }}
                            >
                              <Sparkles
                                size={13}
                                color="var(--color-primary)"
                              />
                              Personalize service
                              {picked.addons.length > 0
                                ? ` (${picked.addons.length} add-on)`
                                : ''}
                            </span>
                            {isExpanded ? (
                              <ChevronUp size={14} />
                            ) : (
                              <ChevronDown size={14} />
                            )}
                          </button>

                          {isExpanded && (
                            <PersonalizeBox>
                              {serviceAddons.length > 0 && (
                                <div
                                  style={{
                                    display: 'flex',
                                    flexDirection: 'column',
                                    gap: '0.35rem',
                                  }}
                                >
                                  <SubNote style={{ fontWeight: 700 }}>
                                    Optional Add-ons (0% fee):
                                  </SubNote>
                                  {serviceAddons.map(addon => {
                                    const checked = picked.addons.some(
                                      a => a.addonId === addon.id,
                                    );
                                    return (
                                      <label
                                        key={addon.id}
                                        style={{
                                          display: 'flex',
                                          alignItems: 'center',
                                          justifyContent: 'space-between',
                                          gap: '0.5rem',
                                          fontSize: '0.78rem',
                                          cursor: 'pointer',
                                        }}
                                      >
                                        <span
                                          style={{
                                            display: 'inline-flex',
                                            alignItems: 'center',
                                            gap: '0.4rem',
                                          }}
                                        >
                                          <input
                                            type="checkbox"
                                            checked={checked}
                                            onChange={() =>
                                              onToggleAddon(service.id, addon)
                                            }
                                          />
                                          {addon.name}
                                        </span>
                                        <strong>
                                          +
                                          {formatPrice(
                                            Number(addon.price) || 0,
                                          )}
                                        </strong>
                                      </label>
                                    );
                                  })}
                                </div>
                              )}

                              <div>
                                <SubNote
                                  style={{
                                    fontWeight: 700,
                                    marginBottom: '0.25rem',
                                  }}
                                >
                                  Service preferences / customization note:
                                </SubNote>
                                <TextInput
                                  value={picked.notes}
                                  onChange={e =>
                                    onNotesChange(picked.key, e.target.value)
                                  }
                                  placeholder="E.g. Pastel floral colour palette, Veg live counter..."
                                />
                              </div>
                            </PersonalizeBox>
                          )}
                        </>
                      )}
                    </ServiceCardBody>
                  </ServicePickCard>
                );
              })}
            </ServicesCatalogGrid>
          )}
        </div>

        {/* Sticky Event Plan Summary Sidebar */}
        <SidebarCard>
          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              marginBottom: '0.75rem',
            }}
          >
            <h3 style={{ margin: 0, fontSize: '1.05rem', fontWeight: 800 }}>
              Your Event Plan
            </h3>
            <CountBadge $filled={selections.length > 0}>
              {selections.length}
            </CountBadge>
          </div>

          <div style={{ marginBottom: '1rem' }}>
            <SubNote style={{ fontWeight: 700, marginBottom: '0.3rem' }}>
              Target Wedding Budget (optional)
            </SubNote>
            <TextInput
              type="number"
              min={0}
              step={5000}
              placeholder="e.g. 150000"
              value={targetBudget ?? ''}
              onChange={e => {
                const raw = e.target.value.trim();
                onTargetBudgetChange(raw ? Math.max(0, Number(raw)) : null);
              }}
            />
            {targetBudget && targetBudget > 0 ? (
              <>
                <BudgetProgressTrack>
                  <BudgetProgressFill $pct={budgetPct} $over={overBudget} />
                </BudgetProgressTrack>
                <SubNote
                  style={{
                    marginTop: '0.25rem',
                    color: overBudget
                      ? '#DC2626'
                      : 'var(--color-text-secondary)',
                    fontWeight: overBudget ? 700 : 500,
                  }}
                >
                  {overBudget
                    ? `${formatPrice(
                        estimatedTotal - targetBudget,
                      )} above target budget`
                    : `${formatPrice(
                        Math.max(0, targetBudget - estimatedTotal),
                      )} remaining of ${formatPrice(targetBudget)}`}
                </SubNote>
              </>
            ) : null}
          </div>

          {selections.length === 0 ? (
            <SubNote style={{ padding: '1rem 0' }}>
              Select services across Venue, Stage, Decoration, Catering,
              Photography, DJ &amp; Wedding Entry to build your consolidated
              plan.
            </SubNote>
          ) : (
            <div
              style={{
                display: 'flex',
                flexDirection: 'column',
                gap: '0.55rem',
                marginBottom: '1rem',
              }}
            >
              {selections.map(item => (
                <div
                  key={item.key}
                  style={{
                    display: 'flex',
                    alignItems: 'flex-start',
                    justifyContent: 'space-between',
                    gap: '0.5rem',
                    padding: '0.55rem 0.65rem',
                    borderRadius: '0.65rem',
                    background: 'var(--color-bg-alt)',
                  }}
                >
                  <div style={{ minWidth: 0 }}>
                    <div
                      style={{
                        fontSize: '0.82rem',
                        fontWeight: 700,
                        color: 'var(--color-text)',
                      }}
                    >
                      {item.title}
                    </div>
                    <SubNote>
                      {item.categoryName}
                      {item.addons.length > 0
                        ? ` · +${item.addons.length} add-on`
                        : ''}
                    </SubNote>
                  </div>
                  <div
                    style={{
                      display: 'flex',
                      alignItems: 'center',
                      gap: '0.45rem',
                      flexShrink: 0,
                    }}
                  >
                    <strong style={{ fontSize: '0.82rem' }}>
                      {formatPrice(selectionLineTotal(item))}
                    </strong>
                    <button
                      type="button"
                      onClick={() => onRemoveSelection(item.key)}
                      aria-label={`Remove ${item.title}`}
                      style={{
                        border: 'none',
                        background: 'transparent',
                        color: 'var(--color-text-secondary)',
                        cursor: 'pointer',
                        padding: 2,
                      }}
                    >
                      <Trash2 size={14} />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )}

          <div
            style={{
              borderTop: '1px solid var(--color-border)',
              paddingTop: '0.85rem',
              marginBottom: '1rem',
            }}
          >
            <SubNote>Estimated Combined Total</SubNote>
            <TotalValue>{formatPrice(estimatedTotal)}</TotalValue>
            <SubNote>
              Advance payable upon confirmation: {formatPrice(estimatedAdvance)}
            </SubNote>
          </div>

          <PrimaryActionBtn
            type="button"
            disabled={selections.length === 0}
            onClick={onContinue}
            style={{ width: '100%' }}
          >
            Continue to Event Details
            <ArrowRight size={16} />
          </PrimaryActionBtn>
        </SidebarCard>
      </TwoColLayout>

      {selections.length > 0 && (
        <MobileContinueBar>
          <div>
            <SubNote>
              {selections.length}{' '}
              {selections.length === 1 ? 'service' : 'services'} selected
            </SubNote>
            <strong style={{ fontSize: '1rem' }}>
              {formatPrice(estimatedTotal)}
            </strong>
          </div>
          <PrimaryActionBtn
            type="button"
            onClick={onContinue}
            style={{
              flex: '0 0 auto',
              minWidth: 'unset',
              padding: '0.55rem 1.1rem',
            }}
          >
            Event Details
            <ArrowRight size={15} />
          </PrimaryActionBtn>
        </MobileContinueBar>
      )}
    </>
  );
}
