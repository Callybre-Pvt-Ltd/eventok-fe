import { useEffect } from 'react';
import { useTranslation } from 'react-i18next';
import { applyPageSeo, type PageSeo } from '@/utils/seo';

/** Replaces the route's default head tags once the page's own data is known. */
export function usePageSeo(page: PageSeo | null) {
  const { t } = useTranslation();
  const serialized = page ? JSON.stringify(page) : null;

  useEffect(() => {
    if (!serialized) return;
    const next = JSON.parse(serialized) as PageSeo;
    applyPageSeo({
      ...next,
      title: t('seo.titleTemplate', { title: next.title }),
    });
  }, [serialized, t]);
}
