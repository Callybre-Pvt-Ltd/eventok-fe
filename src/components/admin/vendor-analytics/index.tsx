import {
  Bar,
  BarChart,
  CartesianGrid,
  Cell,
  LabelList,
  Pie,
  PieChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts';
import { useTranslation } from 'react-i18next';
import { ChartTooltip } from '@/components/admin/chart-tooltip';
import { VendorKpis } from '@/components/admin/vendor-kpis';
import { VendorTrend } from '@/components/admin/vendor-trend';
import { EmptyState } from '@/components/global/empty-state';
import { usePortalPalette } from '@/components/ui/portal-primitives/helper';
import type { VendorAnalytics } from '@/services/miscService';
import type { VendorRangeDays } from './helper';
import {
  CardHead,
  CardHint,
  ChartBody,
  ChartCard,
  ChartGrid,
  ChartTitle,
  ControlsRow,
  DonutCenter,
  DonutLabel,
  DonutLayout,
  DonutTotal,
  DonutWrap,
  LegendDot,
  LegendLeft,
  LegendPct,
  LegendRight,
  OverviewEyebrow,
  OverviewHeader,
  OverviewHeading,
  OverviewSub,
  OverviewTitle,
  OverviewWrap,
  RatioFill,
  RatioLegend,
  RatioSection,
  RatioTrack,
  SegmentBtn,
  SegmentedGroup,
  StatusLegendList,
  StatusLegendRow,
  WideChart,
} from './styled';

export interface VendorOverviewProps {
  data: VendorAnalytics;
  rangeDays?: VendorRangeDays;
  onRangeChange?: (days: VendorRangeDays) => void;
  isFetching?: boolean;
  onSelectStatus?: (
    statusFilter: 'all' | 'approved' | 'pending' | 'rejected',
  ) => void;
}

const STATUS_ORDER = [
  'APPROVED',
  'PENDING',
  'UNDER_REVIEW',
  'REJECTED',
] as const;

const RANGE_OPTIONS: { days: VendorRangeDays; label: string }[] = [
  { days: 7, label: '7D' },
  { days: 30, label: '30D' },
  { days: 90, label: '90D' },
  { days: 365, label: '1Y' },
];

const pctOf = (part: number, total: number): number =>
  total > 0 ? Math.round((part / total) * 100) : 0;

const toStatusRouteFilter = (
  status: (typeof STATUS_ORDER)[number],
): 'approved' | 'pending' | 'rejected' => {
  if (status === 'APPROVED') return 'approved';
  if (status === 'REJECTED') return 'rejected';
  return 'pending';
};

export function VendorOverview({
  data,
  rangeDays = 30,
  onRangeChange,
  isFetching = false,
  onSelectStatus,
}: VendorOverviewProps) {
  const { t } = useTranslation();
  const { palette } = usePortalPalette();

  // Colours come from the active theme palette so light and dark modes both work.
  const statusColors: Record<(typeof STATUS_ORDER)[number], string> = {
    APPROVED: palette.success,
    PENDING: palette.warning,
    UNDER_REVIEW: palette.accentBlue,
    REJECTED: palette.error,
  };

  const activePct = pctOf(data.active, data.total);
  const inactivePct = data.total > 0 ? 100 - activePct : 0;

  const statusRows = STATUS_ORDER.map(status => {
    const value = data.byStatus[status] ?? 0;
    return {
      status,
      name: t(`admin.vendorStatus.${status}`),
      value,
      pct: pctOf(value, data.total),
      color: statusColors[status],
    };
  });
  const donutSlices = statusRows.filter(item => item.value > 0);

  const activityData = [
    {
      name: t('admin.activeVendors'),
      value: data.active,
      pct: activePct,
      fill: palette.success,
    },
    {
      name: t('admin.inactiveVendors'),
      value: data.inactive,
      pct: inactivePct,
      fill: palette.textMuted,
    },
  ];

  return (
    <OverviewWrap $dimmed={isFetching}>
      <OverviewHeader>
        <OverviewHeading>
          <OverviewEyebrow>{t('admin.vendorAnalyticsEyebrow')}</OverviewEyebrow>
          <OverviewTitle $palette={palette}>
            {t('admin.vendorAnalyticsTitle')}
          </OverviewTitle>
          <OverviewSub $palette={palette}>
            {t('admin.vendorAnalyticsSub')}
          </OverviewSub>
        </OverviewHeading>

        {onRangeChange && (
          <ControlsRow>
            <SegmentedGroup role="group" aria-label={t('admin.vendorRange')}>
              {RANGE_OPTIONS.map(option => (
                <SegmentBtn
                  key={option.days}
                  type="button"
                  $active={rangeDays === option.days}
                  onClick={() => onRangeChange(option.days)}
                >
                  {option.label}
                </SegmentBtn>
              ))}
            </SegmentedGroup>
          </ControlsRow>
        )}
      </OverviewHeader>

      <VendorKpis data={data} rangeDays={rangeDays} />

      <ChartGrid>
        <ChartCard $palette={palette}>
          <CardHead>
            <ChartTitle $palette={palette}>
              {t('admin.vendorOverview')}
            </ChartTitle>
            <CardHint $tone="success">
              {t('admin.percentActive', { percent: activePct })}
            </CardHint>
          </CardHead>

          {data.total === 0 ? (
            <EmptyState description={t('admin.noVendorData')} />
          ) : (
            <>
              <ChartBody>
                <ResponsiveContainer width="100%" height="100%" minWidth={0}>
                  <BarChart
                    data={activityData}
                    margin={{ top: 20, right: 12, left: 0, bottom: 0 }}
                  >
                    <CartesianGrid vertical={false} stroke={palette.border} />
                    <XAxis
                      dataKey="name"
                      stroke={palette.textMuted}
                      tick={{ fontSize: 12 }}
                    />
                    <YAxis
                      allowDecimals={false}
                      stroke={palette.textMuted}
                      tick={{ fontSize: 12 }}
                    />
                    <Tooltip
                      content={ChartTooltip}
                      cursor={{ fill: palette.primaryLight }}
                    />
                    <Bar
                      dataKey="value"
                      radius={[8, 8, 0, 0]}
                      maxBarSize={72}
                      isAnimationActive={false}
                    >
                      {activityData.map(item => (
                        <Cell key={item.name} fill={item.fill} />
                      ))}
                      <LabelList
                        dataKey="value"
                        position="top"
                        fill={palette.text}
                        fontSize={12}
                        fontWeight={700}
                      />
                    </Bar>
                  </BarChart>
                </ResponsiveContainer>
              </ChartBody>

              <RatioSection>
                <RatioTrack aria-hidden="true">
                  <RatioFill $pct={activePct} $color={palette.success} />
                  <RatioFill $pct={inactivePct} $color={palette.textMuted} />
                </RatioTrack>
                <RatioLegend>
                  <LegendLeft>
                    <LegendDot $color={palette.success} />
                    <span>
                      {t('admin.activeVendors')}: {data.active} ({activePct}%)
                    </span>
                  </LegendLeft>
                  <LegendLeft>
                    <LegendDot $color={palette.textMuted} />
                    <span>
                      {t('admin.inactiveVendors')}: {data.inactive} (
                      {inactivePct}%)
                    </span>
                  </LegendLeft>
                </RatioLegend>
              </RatioSection>
            </>
          )}
        </ChartCard>

        <ChartCard $palette={palette}>
          <CardHead>
            <ChartTitle $palette={palette}>
              {t('admin.vendorStatusMix')}
            </ChartTitle>
            <CardHint $tone="neutral">
              {t('admin.countTotal', { count: data.total })}
            </CardHint>
          </CardHead>

          {donutSlices.length === 0 ? (
            <EmptyState description={t('admin.noVendorData')} />
          ) : (
            <DonutLayout>
              <DonutWrap>
                <ResponsiveContainer width="100%" height="100%" minWidth={0}>
                  <PieChart>
                    <Pie
                      data={donutSlices}
                      dataKey="value"
                      nameKey="name"
                      innerRadius="60%"
                      outerRadius="86%"
                      paddingAngle={3}
                      isAnimationActive={false}
                    >
                      {donutSlices.map(item => (
                        <Cell key={item.status} fill={item.color} />
                      ))}
                    </Pie>
                    <Tooltip content={ChartTooltip} />
                  </PieChart>
                </ResponsiveContainer>
                <DonutCenter>
                  <DonutTotal $palette={palette}>{data.total}</DonutTotal>
                  <DonutLabel $palette={palette}>
                    {t('admin.vendors')}
                  </DonutLabel>
                </DonutCenter>
              </DonutWrap>

              <StatusLegendList>
                {statusRows.map(row => (
                  <StatusLegendRow
                    key={row.status}
                    type="button"
                    $clickable={Boolean(onSelectStatus)}
                    onClick={() =>
                      onSelectStatus?.(toStatusRouteFilter(row.status))
                    }
                  >
                    <LegendLeft>
                      <LegendDot $color={row.color} />
                      <span>{row.name}</span>
                    </LegendLeft>
                    <LegendRight>
                      <span>{row.value}</span>
                      <LegendPct $palette={palette}>({row.pct}%)</LegendPct>
                    </LegendRight>
                  </StatusLegendRow>
                ))}
              </StatusLegendList>
            </DonutLayout>
          )}
        </ChartCard>

        <WideChart>
          <VendorTrend data={data} />
        </WideChart>
      </ChartGrid>
    </OverviewWrap>
  );
}
