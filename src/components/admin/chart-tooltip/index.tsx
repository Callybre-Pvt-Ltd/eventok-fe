import { useTranslation } from 'react-i18next';
import type { TooltipContentProps } from 'recharts';
import { usePortalPalette } from '@/components/ui/portal-primitives/helper';
import { readTooltip } from './helper';
import { TooltipCard, TooltipTitle, TooltipValue } from './styled';

export function ChartTooltip(props: TooltipContentProps) {
  const { t } = useTranslation();
  const { palette } = usePortalPalette();
  const point = readTooltip(props);

  if (!point) return null;

  return (
    <TooltipCard $palette={palette}>
      <TooltipTitle $palette={palette}>{point.title}</TooltipTitle>
      <TooltipValue $palette={palette}>
        {t('admin.vendorCount', { count: point.count })}
      </TooltipValue>
    </TooltipCard>
  );
}
