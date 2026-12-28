import {
  Area,
  AreaChart,
  CartesianGrid,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts';
import { useTranslation } from 'react-i18next';
import { ChartTooltip } from '@/components/admin/chart-tooltip';
import { EmptyState } from '@/components/global/empty-state';
import { usePortalPalette } from '@/components/ui/portal-primitives/helper';
import type { VendorAnalytics } from '@/services/miscService';
import { formatDate } from '@/utils/admin/format';
import { useVendorTrend } from './helper';
import {
  CardHead,
  CardHint,
  ChartBody,
  ChartCard,
  ChartTitle,
  ControlsRow,
  SegmentBtn,
  SegmentedGroup,
} from './styled';

export function VendorTrend({ data }: { data: VendorAnalytics }) {
  const { t } = useTranslation();
  const { palette } = usePortalPalette();
  const { trendData, trendMode, setTrendMode } = useVendorTrend(data);

  return (
    <ChartCard $palette={palette}>
      <CardHead>
        <ChartTitle $palette={palette}>
          {t('admin.registrationTrend')}
        </ChartTitle>
        <ControlsRow>
          <CardHint
            $tone={data.registrationsInRange > 0 ? 'primary' : 'neutral'}
          >
            {data.registrationsInRange > 0
              ? t('admin.trendSummary', {
                  count: data.registrationsInRange,
                  from: formatDate(data.from),
                  to: formatDate(data.to),
                })
              : t('admin.noVendorData')}
          </CardHint>
          <SegmentedGroup role="group" aria-label={t('admin.trendView')}>
            <SegmentBtn
              type="button"
              $active={trendMode === 'daily'}
              onClick={() => setTrendMode('daily')}
            >
              {t('admin.dailyRegistrations')}
            </SegmentBtn>
            <SegmentBtn
              type="button"
              $active={trendMode === 'cumulative'}
              onClick={() => setTrendMode('cumulative')}
            >
              {t('admin.cumulativeRegistrations')}
            </SegmentBtn>
          </SegmentedGroup>
        </ControlsRow>
      </CardHead>

      {trendData.length === 0 ? (
        <EmptyState description={t('admin.noVendorData')} />
      ) : (
        <ChartBody>
          <ResponsiveContainer width="100%" height="100%" minWidth={0}>
            <AreaChart
              data={trendData}
              margin={{ top: 10, right: 12, left: 0, bottom: 0 }}
            >
              <defs>
                <linearGradient
                  id="vendorTrendFill"
                  x1="0"
                  y1="0"
                  x2="0"
                  y2="1"
                >
                  <stop
                    offset="0%"
                    stopColor={palette.primary}
                    stopOpacity={0.35}
                  />
                  <stop
                    offset="100%"
                    stopColor={palette.primary}
                    stopOpacity={0.02}
                  />
                </linearGradient>
              </defs>
              <CartesianGrid
                vertical={false}
                strokeDasharray="3 3"
                stroke={palette.border}
              />
              <XAxis
                dataKey="label"
                stroke={palette.textMuted}
                tick={{ fontSize: 12 }}
                minTickGap={18}
              />
              <YAxis
                allowDecimals={false}
                stroke={palette.textMuted}
                tick={{ fontSize: 12 }}
              />
              <Tooltip content={ChartTooltip} />
              <Area
                type="monotone"
                dataKey={trendMode === 'daily' ? 'count' : 'cumulative'}
                stroke={palette.primary}
                fill="url(#vendorTrendFill)"
                strokeWidth={2.5}
                activeDot={{ r: 5, fill: palette.primary }}
                isAnimationActive={false}
              />
            </AreaChart>
          </ResponsiveContainer>
        </ChartBody>
      )}
    </ChartCard>
  );
}
