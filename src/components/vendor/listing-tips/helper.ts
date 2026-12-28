import { useTranslation } from 'react-i18next';
import {
  CalendarCheck2,
  ImagePlus,
  ListChecks,
  PackagePlus,
} from 'lucide-react';
import { ROUTES } from '@/constants/routes';

const TIPS = [
  { key: 'Photos', icon: ImagePlus, to: ROUTES.VENDOR_SERVICES },
  { key: 'Included', icon: ListChecks, to: ROUTES.VENDOR_SERVICES },
  { key: 'Package', icon: PackagePlus, to: ROUTES.VENDOR_PACKAGES },
  { key: 'Reply', icon: CalendarCheck2, to: ROUTES.VENDOR_BOOKINGS },
] as const;

export function useListingTips() {
  const { t } = useTranslation();
  return TIPS.map(({ key, icon, to }) => ({
    key,
    icon,
    to,
    title: t(`vendor.tip${key}`),
    text: t(`vendor.tip${key}Text`),
  }));
}
