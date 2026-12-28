import { useTranslation } from 'react-i18next';
import { useGuide } from '@/components/storefront/guide-article/helper';
import { ROUTES } from '@/constants/routes';
import { usePageSeo } from '@/hooks/seo/use-page-seo';
import { breadcrumbSchema, faqSchema } from '@/utils/seo';

export function useEventOrganisersPage() {
  const { t } = useTranslation();
  const guide = useGuide('organisers');

  usePageSeo(
    guide && {
      title: guide.title,
      description: guide.description,
      schema: [
        breadcrumbSchema([
          { name: t('storefront.shopBreadcrumbHome'), path: ROUTES.HOME },
          { name: guide.title, path: ROUTES.EVENT_ORGANISERS },
        ]),
        faqSchema(guide.faqs),
      ],
    },
  );

  return { t, title: guide?.title };
}
