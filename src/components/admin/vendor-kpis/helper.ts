import { useTranslation } from 'react-i18next';
import type { VendorAnalytics } from '@/services/miscService';
import { formatDate } from '@/utils/admin/format';

export function useVendorKpis(data: VendorAnalytics, rangeDays: number) {
  const { t } = useTranslation();

  const activePct =
    data.total > 0 ? Math.round((data.active / data.total) * 100) : 0;
  const waiting =
    (data.byStatus.PENDING ?? 0) + (data.byStatus.UNDER_REVIEW ?? 0);
  const peak = data.registrations.reduce(
    (best, point) => (point.count > best.count ? point : best),
    { date: '', count: 0 },
  );

  return [
    {
      label: t('admin.totalVendors'),
      value: data.total,
      note: t('admin.kpiTotalNote', {
        approved: data.byStatus.APPROVED ?? 0,
        waiting,
      }),
    },
    {
      label: t('admin.activeVendors'),
      value: data.active,
      note: t('admin.kpiActiveNote', { percent: activePct }),
    },
    {
      label: t('admin.inactiveVendors'),
      value: data.inactive,
      note: t('admin.kpiInactiveNote'),
    },
    {
      label: t('admin.registrationsInRange', { count: rangeDays }),
      value: data.registrationsInRange,
      note:
        peak.count > 0
          ? t('admin.kpiPeakNote', {
              count: peak.count,
              date: formatDate(peak.date),
            })
          : t('admin.noVendorData'),
    },
  ];
}
