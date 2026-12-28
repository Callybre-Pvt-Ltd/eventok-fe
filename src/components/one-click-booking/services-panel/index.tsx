import { Button } from 'antd';
import { useTranslation } from 'react-i18next';
import { CustomAntdSearchInput } from '@/components/global/custom-antd-search-input';
import { EmptyState } from '@/components/global/empty-state';
import { ErrorState } from '@/components/global/error-state';
import { FilterSelect } from '@/components/global/filter-select';
import { LoadingState } from '@/components/global/loading-state';
import { PlanSummary } from '@/components/one-click-booking/plan-summary';
import { ServiceGroup } from '@/components/one-click-booking/service-group';
import {
  Muted,
  Toolbar,
  TwoColumns,
} from '@/components/one-click-booking/shared/styled';
import type { usePlanCatalog } from '@/hooks/one-click-booking/use-plan-catalog';
import type { usePlanSelections } from '@/hooks/one-click-booking/use-plan-selections';
import { budgetOptions } from '@/utils/one-click-booking/plan';
import { formatPrice } from '@/utils/storefront/pricing';
import { ContinueBar, Filters, Groups, SearchSlot } from './styled';

interface ServicesPanelProps {
  catalog: ReturnType<typeof usePlanCatalog>['services'];
  plan: ReturnType<typeof usePlanSelections>;
  budget: number | null;
  onContinue: () => void;
}

export function ServicesPanel({
  catalog,
  plan,
  budget,
  onContinue,
}: ServicesPanelProps) {
  const { t } = useTranslation();

  if (catalog.isLoading) return <LoadingState />;
  if (catalog.isError) return <ErrorState onRetry={catalog.retry} />;

  return (
    <>
      <TwoColumns>
        <div>
          <Toolbar>
            <SearchSlot>
              <CustomAntdSearchInput
                value={catalog.search}
                onChange={catalog.setSearch}
                placeholder={t('planner.searchServices')}
              />
            </SearchSlot>
            <Filters>
              <FilterSelect
                label={t('planner.serviceType')}
                value={catalog.track}
                onChange={catalog.setTrack}
                options={[
                  { value: 'all', label: t('planner.trackAll') },
                  ...catalog.tracks.map(({ id, labelKey, count }) => ({
                    value: id,
                    label: `${t(labelKey)} (${count})`,
                  })),
                ]}
              />
              <FilterSelect
                label={t('planner.priceRange')}
                value={catalog.priceRange}
                onChange={catalog.setPriceRange}
                options={budgetOptions(t)}
              />
            </Filters>
          </Toolbar>
          {catalog.groups.length === 0 ? (
            <EmptyState
              title={t('planner.servicesEmptyTitle')}
              description={t('planner.servicesEmpty')}
              action={
                <Button size="large" onClick={catalog.clearFilters}>
                  {t('planner.clearFilters')}
                </Button>
              }
            />
          ) : (
            <Groups>
              {catalog.groups.map(group => (
                <ServiceGroup key={group.id} group={group} plan={plan} />
              ))}
            </Groups>
          )}
        </div>
        <PlanSummary
          selections={plan.selections}
          total={plan.total}
          advance={plan.advance}
          budget={budget}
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
            {t('planner.toReview')}
          </Button>
        </ContinueBar>
      )}
    </>
  );
}
