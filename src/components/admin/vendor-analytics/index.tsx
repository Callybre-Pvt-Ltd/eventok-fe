import { useState } from 'react';
import {
  Area,
  AreaChart,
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
import { EmptyState } from '@/components/global/empty-state';
import { usePortalPalette } from '@/components/ui/portal-primitives/helper';
import {
  StatCard,
  StatLabel,
  StatValue,
} from '@/components/ui/portal-primitives/styled';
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
  KpiMeta,
  KpiRow,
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
  TooltipCard,
  TooltipTitle,
  TooltipValue,
  WideChart,
} from './styled';

export interface VendorOverviewProps {
  data: VendorAnalytics;
  rangeDays?: VendorRangeDays;
  onRangeChange?: (days: VendorRangeDays) => void;
  isFetching?: boolean;
  showKpis?: boolean;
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
  showKpis = true,
  onSelectStatus,
}: VendorOverviewProps) {
  const { t } = useTranslation();
  const { palette } = usePortalPalette();
  const [trendMode, setTrendMode] = useState<'daily' | 'cumulative'>('daily');

  // Colours come from the active theme palette so light and dark modes both work.
  const statusColors: Record<(typeof STATUS_ORDER)[number], string> = {
    APPROVED: palette.success,
    PENDING: palette.warning,
    UNDER_REVIEW: palette.accentBlue,
    REJECTED: palette.error,
  };

  const activePct = pctOf(data.active, data.total);
  const inactivePct = data.total > 0 ? 100 - activePct : 0;
  const pendingReviewCount =
    (data.byStatus.PENDING ?? 0) + (data.byStatus.UNDER_REVIEW ?? 0);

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

  let running = 0;
  let peakDay = { date: '', count: 0 };
  const trendData = data.registrations.map(point => {
    running += point.count;
    if (point.count >= peakDay.count) {
      peakDay = { date: point.date.slice(5), count: point.count };
    }
    return {
      label: point.date.slice(5),
      fullDate: point.date,
      count: point.count,
      cumulative: running,
    };
  });

  const renderChartTooltip = ({
    active,
    payload,
    label,
  }: {
    active?: boolean;
    payload?: ReadonlyArray<{
      name?: string;
      value?: number | string;
      payload?: Record<string, unknown>;
    }>;
    label?: string | number;
  }) => {
    if (!active || !payload?.length) return null;
    const item = payload[0];
    const rowTitle =
      (item.payload?.fullDate as string | undefined) ??
      (item.payload?.name as string | undefined) ??
      String(label ?? '');
    const numericVal = Number(item.value ?? 0);
    return (
      <TooltipCard $palette={palette}>
        <TooltipTitle $palette={palette}>{rowTitle}</TooltipTitle>
        <TooltipValue $palette={palette}>
          {numericVal.toLocaleString()}{' '}
          {numericVal === 1 ? 'vendor' : 'vendors'}
        </TooltipValue>
      </TooltipCard>
    );
  };

  return (
    <OverviewWrap style={{ opacity: isFetching ? 0.78 : 1 }}>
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
            <SegmentedGroup role="group" aria-label="Vendor registration range">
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

      {showKpis && (
        <KpiRow>
          <StatCard $palette={palette}>
            <StatLabel $palette={palette}>{t('admin.totalVendors')}</StatLabel>
            <StatValue $palette={palette}>
              {data.total.toLocaleString()}
            </StatValue>
            <KpiMeta $palette={palette}>
              {data.byStatus.APPROVED ?? 0} approved · {pendingReviewCount} in
              review
            </KpiMeta>
          </StatCard>

          <StatCard $palette={palette}>
            <StatLabel $palette={palette}>{t('admin.activeVendors')}</StatLabel>
            <StatValue $palette={palette} style={{ color: palette.success }}>
              {data.active.toLocaleString()}
            </StatValue>
            <KpiMeta $palette={palette}>
              {activePct}% of total vendors live
            </KpiMeta>
          </StatCard>

          <StatCard $palette={palette}>
            <StatLabel $palette={palette}>
              {t('admin.inactiveVendors')}
            </StatLabel>
            <StatValue $palette={palette} style={{ color: palette.text }}>
              {data.inactive.toLocaleString()}
            </StatValue>
            <KpiMeta $palette={palette}>
              {inactivePct}% pending, rejected or paused
            </KpiMeta>
          </StatCard>

          <StatCard $palette={palette}>
            <StatLabel $palette={palette}>
              {t('admin.registrationsInRange')} ({rangeDays}D)
            </StatLabel>
            <StatValue $palette={palette}>
              {data.registrationsInRange.toLocaleString()}
            </StatValue>
            <KpiMeta $palette={palette}>
              {peakDay.count > 0
                ? `Peak ${peakDay.count} on ${peakDay.date}`
                : `${data.from} → ${data.to}`}
            </KpiMeta>
          </StatCard>
        </KpiRow>
      )}

      <ChartGrid>
        <ChartCard $palette={palette}>
          <CardHead>
            <ChartTitle $palette={palette}>
              {t('admin.vendorOverview')}
            </ChartTitle>
            <CardHint $tone="success">{activePct}% active</CardHint>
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
                      content={renderChartTooltip}
                      cursor={{ fill: 'rgba(234, 88, 12, 0.06)' }}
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
            <CardHint $tone="neutral">{data.total} total</CardHint>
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
                    <Tooltip content={renderChartTooltip} />
                  </PieChart>
                </ResponsiveContainer>
                <DonutCenter>
                  <DonutTotal $palette={palette}>{data.total}</DonutTotal>
                  <DonutLabel $palette={palette}>Vendors</DonutLabel>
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
                    ? `${data.registrationsInRange} new · ${data.from} → ${data.to}`
                    : t('admin.noVendorData')}
                </CardHint>
                <SegmentedGroup
                  role="group"
                  aria-label="Registration chart view"
                >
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
                    <Tooltip content={renderChartTooltip} />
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
        </WideChart>
      </ChartGrid>
    </OverviewWrap>
  );
}
