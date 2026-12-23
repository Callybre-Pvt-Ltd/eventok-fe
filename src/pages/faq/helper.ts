import { useTranslation } from 'react-i18next';
import { usePageSeo } from '@/hooks/seo/use-page-seo';
import { faqSchema } from '@/utils/seo';

const QUESTIONS = [
  'Book',
  'Account',
  'Pay',
  'Decline',
  'Cancel',
  'Package',
  'Vendor',
] as const;

export function useFaqPage() {
  const { t } = useTranslation();

  const questions = QUESTIONS.map(key => ({
    key,
    question: t(`marketplace.faq${key}`),
    answer: t(`marketplace.faq${key}Text`),
  }));

  usePageSeo({
    title: t('seo.faqTitle'),
    description: t('seo.faqDescription'),
    schema: [faqSchema(questions)],
  });

  return { t, questions };
}
