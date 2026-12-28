import { Alert, Button } from 'antd';
import { Link } from 'react-router-dom';
import { ApplicationDocuments } from '@/components/vendor/application-documents';
import { ROUTES } from '@/constants/routes';
import type { VendorPrivate } from '@/types';
import { useApplicationStatus } from './helper';
import { Actions, Card, Next, NextTitle } from './styled';

export function ApplicationStatus({ vendor }: { vendor: VendorPrivate }) {
  const { t, tone, documents, needsDocuments, showErrors, upload } =
    useApplicationStatus(vendor);

  return (
    <Card>
      <Alert
        type={tone}
        showIcon
        title={t(`onboarding.status_${vendor.status}`)}
        description={
          vendor.status === 'rejected' && vendor.rejectionReason
            ? t('onboarding.rejectionReason', {
                reason: vendor.rejectionReason,
              })
            : t(`onboarding.statusBody_${vendor.status}`)
        }
      />

      {needsDocuments && (
        <>
          <NextTitle>{t('onboarding.finishDocuments')}</NextTitle>
          <ApplicationDocuments documents={documents} showErrors={showErrors} />
          <Actions>
            <Button
              type="primary"
              size="large"
              loading={documents.uploading}
              onClick={() => void upload()}
            >
              {t('onboarding.uploadDocuments')}
            </Button>
          </Actions>
        </>
      )}

      {vendor.status !== 'rejected' && !needsDocuments && (
        <>
          <NextTitle>{t('onboarding.nextTitle')}</NextTitle>
          <Next>
            <li>{t('onboarding.nextService')}</li>
            <li>{t('onboarding.nextPhotos')}</li>
            <li>{t('onboarding.nextBookings')}</li>
          </Next>
          <Actions>
            <Link to={ROUTES.VENDOR_DASHBOARD}>
              <Button size="large">{t('onboarding.openWorkspace')}</Button>
            </Link>
            <Link to={`${ROUTES.VENDOR_SERVICES}/new`}>
              <Button type="primary" size="large">
                {t('onboarding.addService')}
              </Button>
            </Link>
          </Actions>
        </>
      )}
    </Card>
  );
}
