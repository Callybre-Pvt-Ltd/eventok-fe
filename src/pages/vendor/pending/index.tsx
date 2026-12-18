import { Button } from 'antd';
import { Clock, ArrowRight } from 'lucide-react';
import { useTranslation } from 'react-i18next';
import { useNavigate } from 'react-router-dom';
import { PublicHeader } from '@/components/global/public-header';
import { usePortalPalette } from '@/components/ui/portal-primitives/helper';
import { ROUTES } from '@/constants/routes';
import { useVendorPending } from './helper';
import {
  ItemMeta,
  PageTitle,
  PendingContent,
  PendingIcon,
  PendingPage,
  PendingWrap,
} from './styled';

export default function VendorPendingPage() {
  const { t } = useTranslation();
  const { palette } = usePortalPalette();
  const navigate = useNavigate();
  useVendorPending();

  return (
    <PendingPage $palette={palette}>
      <PublicHeader />
      <PendingContent>
        <PageTitle $palette={palette}>{t('auth.pendingApproval')}</PageTitle>
        <PendingWrap>
          <PendingIcon $palette={palette}>
            <Clock size={36} />
          </PendingIcon>
          <ItemMeta $palette={palette}>{t('vendor.pendingBanner')}</ItemMeta>
          <Button
            type="primary"
            size="large"
            icon={<ArrowRight size={16} />}
            style={{ marginTop: '1rem' }}
            onClick={() => navigate(ROUTES.VENDOR_DASHBOARD)}
          >
            {t('customer.openVendorPortal')}
          </Button>
        </PendingWrap>
      </PendingContent>
    </PendingPage>
  );
}
