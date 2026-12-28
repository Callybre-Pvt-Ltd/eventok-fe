import { Button } from 'antd';
import { useTranslation } from 'react-i18next';
import { EmptyState } from '@/components/global/empty-state';
import { ErrorState } from '@/components/global/error-state';
import { LoadingState } from '@/components/global/loading-state';
import { PackageCard } from '@/components/one-click-booking/package-card';
import type { usePlanCatalog } from '@/hooks/one-click-booking/use-plan-catalog';
import type { SmartPackage } from '@/types';
import { Grid } from './styled';

interface PackagesPanelProps {
  catalog: ReturnType<typeof usePlanCatalog>['packages'];
  selectedKey: string | null;
  onSelect: (pkg: SmartPackage, customize: boolean) => void;
  onPickServices: () => void;
}

export function PackagesPanel({
  catalog,
  selectedKey,
  onSelect,
  onPickServices,
}: PackagesPanelProps) {
  const { t } = useTranslation();

  if (catalog.isLoading) return <LoadingState />;
  if (catalog.isError) return <ErrorState onRetry={catalog.retry} />;
  if (catalog.items.length === 0) {
    return (
      <EmptyState
        title={t('planner.packagesEmptyTitle')}
        description={t('planner.packagesEmpty')}
        action={
          <Button type="primary" size="large" onClick={onPickServices}>
            {t('planner.modeServices')}
          </Button>
        }
      />
    );
  }

  return (
    <Grid>
      {catalog.items.map(({ pkg, inBudget }) => (
        <PackageCard
          key={pkg.key}
          pkg={pkg}
          inBudget={inBudget}
          selected={pkg.key === selectedKey}
          onSelect={onSelect}
        />
      ))}
    </Grid>
  );
}
