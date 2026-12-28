import { useTranslation } from 'react-i18next';
import { CalendarCheck2, ImagePlus, IndianRupee, Wallet } from 'lucide-react';

const BENEFITS = [
  { key: 'List', icon: ImagePlus },
  { key: 'Price', icon: IndianRupee },
  { key: 'Accept', icon: CalendarCheck2 },
  { key: 'Track', icon: Wallet },
] as const;

export function usePartnerBenefits() {
  const { t } = useTranslation();
  return BENEFITS.map(({ key, icon }) => ({
    key,
    icon,
    title: t(`onboarding.benefit${key}`),
    text: t(`onboarding.benefit${key}Text`),
  }));
}
