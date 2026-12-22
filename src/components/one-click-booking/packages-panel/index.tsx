import { Button } from 'antd';
import { useTranslation } from 'react-i18next';
import { ChipGroup } from '@/components/global/chip-group';
import { EmptyState } from '@/components/global/empty-state';
import { ErrorState } from '@/components/global/error-state';
import { FilterSelect } from '@/components/global/filter-select';
import { LoadingState } from '@/components/global/loading-state';
import { PackageCard } from '@/components/one-click-booking/package-card';
import { Toolbar } from '@/components/one-click-booking/shared/styled';
import { PACKAGE_TIERS } from '@/constants/one-click-booking';
import type { usePlanCatalog } from '@/hooks/one-click-booking/use-plan-catalog';
import type { SmartPackage } from '@/types';
import { budgetOptions } from '@/utils/one-click-booking/plan';
import { Grid } from './styled';

interface PackagesPanelProps {
  catalog: ReturnType<typeof usePlanCatalog>['packages'];
  onSelect: (pkg: SmartPackage, customize: boolean) => void;
  onPickServices: () => void;
}

export function PackagesPanel({
  catalog,
  onSelect,
  onPickServices,
}: PackagesPanelProps) {
  const { t } = useTranslation();

  if (catalog.isLoading) return <LoadingState />;
  if (catalog.isError) return <ErrorState onRetry={catalog.retry} />;

  return (
    <>
      <Toolbar>
        <ChipGroup
          label={t('planner.packageType')}
          options={PACKAGE_TIERS.map(({ id, labelKey }) => ({
            value: id as string,
            label: t(labelKey),
          }))}
          value={catalog.tier}
          onChange={catalog.setTier}
        />
        <FilterSelect
          label={t('planner.budget')}
          value={catalog.budget}
          onChange={catalog.setBudget}
          options={budgetOptions(t)}
        />
      </Toolbar>

      {catalog.items.length === 0 ? (
        <EmptyState
          description={t('planner.packagesEmpty')}
          action={
            <Button type="primary" size="large" onClick={onPickServices}>
              {t('planner.modeServices')}
            </Button>
          }
        />
      ) : (
        <Grid>
          {catalog.items.map(pkg => (
            <PackageCard key={pkg.key} pkg={pkg} onSelect={onSelect} />
          ))}
        </Grid>
      )}
    </>
  );
}
