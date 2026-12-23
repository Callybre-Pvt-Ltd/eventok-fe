import { useTranslation } from 'react-i18next';

const QUESTIONS = [
  'Book',
  'Account',
  'Pay',
  'Decline',
  'Cancel',
  'Package',
  'Vendor',
] as const;

export function useCommonQuestions() {
  const { t } = useTranslation();
  return QUESTIONS.map(key => ({
    key,
    question: t(`marketplace.faq${key}`),
    answer: t(`marketplace.faq${key}Text`),
  }));
}
