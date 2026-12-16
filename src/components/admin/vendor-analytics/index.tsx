import {
  Area,
  AreaChart,
  Bar,
  BarChart,
  CartesianGrid,
  Cell,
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
import type { VendorAnalytics } from '@/services/miscService';
import {
  ChartBody,
  ChartCard,
  ChartGrid,
  ChartTitle,
  KpiRow,
  WideChart,
} from './styled';
import {
  StatCard,
  StatLabel,
  StatValue,
} from '@/components/ui/portal-primitives/styled';

export interface VendorOverviewProps {
  data: VendorAnalytics;
}

const STATUS_ORDER = [
  'APPROVED',
  'PENDING',
  'UNDER_REVIEW',
  'REJECTED',
] as const;

export function VendorOverview({ data }: VendorOverviewProps) {
  const { t } = useTranslation();
  const { palette } = usePortalPalette();

  // Colours come from the active theme palette so light and dark modes both work.
  const statusColors: Record<(typeof STATUS_ORDER)[number], string> = {
    APPROVED: palette.success,
    PENDING: palette.warning,
    UNDER_REVIEW: palette.accentBlue,
    REJECTED: palette.error,
  };

  const statusData = STATUS_ORDER.map(status => ({
    status,
    name: t(`admin.vendorStatus.${status}`),
    value: data.byStatus[status] ?? 0,
  })).filter(item => item.value > 0);

  const activityData = [
    {
      name: t('admin.activeVendors'),
      value: data.active,
      fill: palette.success,
    },
    {
      name: t('admin.inactiveVendors'),
      value: data.inactive,
      fill: palette.textMuted,
    },
  ];

  const trendData = data.registrations.map(p => ({
    date: p.date.slice(5),
    count: p.count,
  }));

  const hasRegistrations = data.registrationsInRange > 0;

  return (
    <>
      <KpiRow>
        <StatCard $palette={palette}>
          <StatLabel $palette={palette}>{t('admin.totalVendors')}</StatLabel>
          <StatValue $palette={palette}>{data.total}</StatValue>
        </StatCard>
        <StatCard $palette={palette}>
          <StatLabel $palette={palette}>{t('admin.activeVendors')}</StatLabel>
          <StatValue $palette={palette}>{data.active}</StatValue>
        </StatCard>
        <StatCard $palette={palette}>
          <StatLabel $palette={palette}>{t('admin.inactiveVendors')}</StatLabel>
          <StatValue $palette={palette}>{data.inactive}</StatValue>
        </StatCard>
        <StatCard $palette={palette}>
          <StatLabel $palette={palette}>
            {t('admin.registrationsInRange')}
          </StatLabel>
          <StatValue $palette={palette}>{data.registrationsInRange}</StatValue>
        </StatCard>
      </KpiRow>

      <ChartGrid>
        <ChartCard $palette={palette}>
          <ChartTitle $palette={palette}>
            {t('admin.vendorStatusMix')}
          </ChartTitle>
          {statusData.length === 0 ? (
            <EmptyState description={t('admin.noVendorData')} />
          ) : (
            <ChartBody>
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie
                    data={statusData}
                    dataKey="value"
                    nameKey="name"
                    innerRadius="55%"
                    outerRadius="85%"
                    isAnimationActive={false}
                  >
                    {statusData.map(item => (
                      <Cell
                        key={item.status}
                        fill={statusColors[item.status]}
                      />
                    ))}
                  </Pie>
                  <Tooltip />
                </PieChart>
              </ResponsiveContainer>
            </ChartBody>
          )}
        </ChartCard>

        <ChartCard $palette={palette}>
          <ChartTitle $palette={palette}>
            {t('admin.vendorOverview')}
          </ChartTitle>
          <ChartBody>
            <ResponsiveContainer width="100%" height="100%">
              <BarChart
                data={activityData}
                margin={{ top: 8, right: 8, left: 0, bottom: 0 }}
              >
                <CartesianGrid vertical={false} stroke={palette.border} />
                <XAxis dataKey="name" stroke={palette.textMuted} />
                <YAxis allowDecimals={false} stroke={palette.textMuted} />
                <Tooltip />
                <Bar
                  dataKey="value"
                  radius={[6, 6, 0, 0]}
                  isAnimationActive={false}
                >
                  {activityData.map(item => (
                    <Cell key={item.name} fill={item.fill} />
                  ))}
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          </ChartBody>
        </ChartCard>

        <WideChart>
          <ChartCard $palette={palette}>
            <ChartTitle $palette={palette}>
              {t('admin.registrationTrend')}
            </ChartTitle>
            {hasRegistrations ? (
              <ChartBody>
                <ResponsiveContainer width="100%" height="100%">
                  <AreaChart
                    data={trendData}
                    margin={{ top: 8, right: 8, left: 0, bottom: 0 }}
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
                          stopOpacity={0}
                        />
                      </linearGradient>
                    </defs>
                    <CartesianGrid vertical={false} stroke={palette.border} />
                    <XAxis
                      dataKey="date"
                      stroke={palette.textMuted}
                      minTickGap={16}
                    />
                    <YAxis allowDecimals={false} stroke={palette.textMuted} />
                    <Tooltip />
                    <Area
                      type="monotone"
                      dataKey="count"
                      stroke={palette.primary}
                      fill="url(#vendorTrendFill)"
                      strokeWidth={2}
                      isAnimationActive={false}
                    />
                  </AreaChart>
                </ResponsiveContainer>
              </ChartBody>
            ) : (
              <EmptyState description={t('admin.noVendorData')} />
            )}
          </ChartCard>
        </WideChart>
      </ChartGrid>
    </>
  );
}
