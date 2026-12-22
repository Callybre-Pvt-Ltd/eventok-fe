import { useTranslation } from 'react-i18next';
import { useNavigate } from 'react-router-dom';
import { ROUTES } from '@/constants/routes';

export function useNotFoundPage() {
  const { t } = useTranslation();
  const navigate = useNavigate();
  return { t, browseServices: () => navigate(ROUTES.SHOP) };
}
