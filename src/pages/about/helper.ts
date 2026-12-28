import { useTranslation } from 'react-i18next';

const STEPS = ['Find', 'Send', 'Confirm', 'Celebrate'] as const;
const PROMISES = ['Checked', 'Prices', 'Private'] as const;

export function useAboutPage() {
  const { t } = useTranslation();
  const read = (group: string, keys: readonly string[]) =>
    keys.map(key => ({
      key,
      title: t(`marketplace.about${group}${key}`),
      text: t(`marketplace.about${group}${key}Text`),
    }));

  return { t, steps: read('Step', STEPS), promises: read('Promise', PROMISES) };
}
