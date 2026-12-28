import { useTranslation } from 'react-i18next';

const STEPS = ['Send', 'Confirm', 'Celebrate'] as const;

export function useBookingSteps() {
  const { t } = useTranslation();
  return STEPS.map(key => ({
    key,
    title: t(`marketplace.aboutStep${key}`),
    text: t(`marketplace.aboutStep${key}Text`),
  }));
}
