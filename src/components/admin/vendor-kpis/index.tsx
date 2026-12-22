import { usePortalPalette } from '@/components/ui/portal-primitives/helper';
import type { VendorAnalytics } from '@/services/miscService';
import { useVendorKpis } from './helper';
import { KpiMeta, KpiRow, StatCard, StatLabel, StatValue } from './styled';

interface VendorKpisProps {
  data: VendorAnalytics;
  rangeDays: number;
}

export function VendorKpis({ data, rangeDays }: VendorKpisProps) {
  const { palette } = usePortalPalette();
  const kpis = useVendorKpis(data, rangeDays);

  return (
    <KpiRow>
      {kpis.map(kpi => (
        <StatCard key={kpi.label} $palette={palette}>
          <StatLabel $palette={palette}>{kpi.label}</StatLabel>
          <StatValue $palette={palette}>{kpi.value.toLocaleString()}</StatValue>
          <KpiMeta $palette={palette}>{kpi.note}</KpiMeta>
        </StatCard>
      ))}
    </KpiRow>
  );
}
