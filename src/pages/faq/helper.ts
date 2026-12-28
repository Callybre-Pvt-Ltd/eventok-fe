import { useTranslation } from 'react-i18next';
import { useCommonQuestions } from '@/components/storefront/common-questions/helper';
import { usePageSeo } from '@/hooks/seo/use-page-seo';
import { faqSchema } from '@/utils/seo';

export function useFaqPage() {
  const { t } = useTranslation();
  const questions = useCommonQuestions();

  usePageSeo({
    title: t('seo.faqTitle'),
    description: t('seo.faqDescription'),
    schema: [faqSchema(questions)],
  });

  return { t };
}
