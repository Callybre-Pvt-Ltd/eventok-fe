import { Button } from 'antd';
import { useTranslation } from 'react-i18next';
import { ChipGroup } from '@/components/global/chip-group';
import { CustomAntdSearchInput } from '@/components/global/custom-antd-search-input';
import { EmptyState } from '@/components/global/empty-state';
import { ErrorState } from '@/components/global/error-state';
import { FilterSelect } from '@/components/global/filter-select';
import { LoadingState } from '@/components/global/loading-state';
import { PlanSummary } from '@/components/one-click-booking/plan-summary';
import { ServiceCard } from '@/components/one-click-booking/service-card';
import {
  Muted,
  Toolbar,
  TwoColumns,
} from '@/components/one-click-booking/shared/styled';
import { WEDDING_CUSTOMIZE_TRACKS } from '@/constants/one-click-booking';
import type { usePlanCatalog } from '@/hooks/one-click-booking/use-plan-catalog';
import type { usePlanSelections } from '@/hooks/one-click-booking/use-plan-selections';
import type { UpdateEventDetail } from '@/types/one-click-booking';
import { budgetOptions } from '@/utils/one-click-booking/plan';
import { formatPrice } from '@/utils/storefront/pricing';
import { ContinueBar, Grid, SearchSlot, Tracks } from './styled';

interface ServicesPanelProps {
  catalog: ReturnType<typeof usePlanCatalog>['services'];
  plan: ReturnType<typeof usePlanSelections>;
  budget: number | null;
  onUpdateDetail: UpdateEventDetail;
  onContinue: () => void;
}

export function ServicesPanel({
  catalog,
  plan,
  budget,
  onUpdateDetail,
  onContinue,
}: ServicesPanelProps) {
  const { t } = useTranslation();

  if (catalog.isLoading) return <LoadingState />;
  if (catalog.isError) return <ErrorState onRetry={catalog.retry} />;

  return (
    <>
      <Toolbar>
        <SearchSlot>
          <CustomAntdSearchInput
            value={catalog.search}
            onChange={catalog.setSearch}
            placeholder={t('planner.searchServices')}
          />
        </SearchSlot>
        <FilterSelect
          label={t('planner.budget')}
          value={catalog.budget}
          onChange={catalog.setBudget}
          options={budgetOptions(t)}
        />
      </Toolbar>
      <Tracks>
        <ChipGroup
          label={t('planner.serviceType')}
          options={WEDDING_CUSTOMIZE_TRACKS.map(({ id, labelKey }) => ({
            value: id,
            label: plan.trackCounts[id]
              ? `${t(labelKey)} (${plan.trackCounts[id]})`
              : t(labelKey),
          }))}
          value={catalog.track}
          onChange={catalog.setTrack}
        />
      </Tracks>

      <TwoColumns>
        {catalog.items.length === 0 ? (
          <EmptyState description={t('planner.servicesEmpty')} />
        ) : (
          <Grid>
            {catalog.items.map(service => (
              <ServiceCard
                key={service.id}
                service={service}
                picked={plan.selections.find(
                  item => item.itemType === 'service' && item.id === service.id,
                )}
                addons={plan.addonsByService[service.id] ?? []}
                expanded={plan.expandedServiceId === service.id}
                onToggle={plan.toggleService}
                onToggleExpanded={plan.toggleExpanded}
                onToggleAddon={plan.toggleAddon}
                onNotesChange={plan.setNotes}
              />
            ))}
          </Grid>
        )}
        <PlanSummary
          selections={plan.selections}
          total={plan.total}
          advance={plan.advance}
          budget={budget}
          onUpdateDetail={onUpdateDetail}
          onRemove={plan.removeSelection}
          onContinue={onContinue}
        />
      </TwoColumns>

      {plan.selections.length > 0 && (
        <ContinueBar>
          <div>
            {formatPrice(plan.total)}
            <Muted>
              {t('planner.serviceCount', { count: plan.selections.length })}
            </Muted>
          </div>
          <Button type="primary" size="large" onClick={onContinue}>
            {t('planner.continue')}
          </Button>
        </ContinueBar>
      )}
    </>
  );
}
