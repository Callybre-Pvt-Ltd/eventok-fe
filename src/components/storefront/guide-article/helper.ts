import '@/i18n/guides';
import { useTranslation } from 'react-i18next';
import type { Guide } from '../../../../shared/guides.js';

/** A category added later has no advice yet. */
export function useGuide(name: string): Guide | null {
  const { t, i18n } = useTranslation();
  const key = `guides.${name}`;
  return i18n.exists(key) ? (t(key, { returnObjects: true }) as Guide) : null;
}
