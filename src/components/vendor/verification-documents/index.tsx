import { Button, Tag, Upload } from 'antd';
import dayjs from 'dayjs';
import { UploadCloud } from 'lucide-react';
import { useTranslation } from 'react-i18next';
import { ErrorState } from '@/components/global/error-state';
import { LoadingState } from '@/components/global/loading-state';
import { useVerificationDocuments } from './helper';
import {
  DocumentActions,
  DocumentCard,
  DocumentGrid,
  DocumentMeta,
  DocumentName,
} from './styled';

export function VerificationDocuments({ vendorId }: { vendorId: string }) {
  const { t } = useTranslation();
  const view = useVerificationDocuments(vendorId);

  if (view.isLoading) return <LoadingState />;
  if (view.isError) {
    return (
      <ErrorState
        message={t('vendor.documentsLoadError')}
        onRetry={view.refetch}
      />
    );
  }

  return (
    <DocumentGrid>
      {view.documents.map(document => (
        <DocumentCard key={document.kind}>
          <DocumentName>{t(`onboarding.doc_${document.kind}`)}</DocumentName>
          <Tag color={document.statusColor}>{t(document.statusKey)}</Tag>
          {document.latest && (
            <DocumentMeta>
              {t('vendor.documentUploadedOn', {
                date: dayjs(document.latest.created_at).format('D MMM YYYY'),
              })}
            </DocumentMeta>
          )}
          <DocumentActions>
            <Upload
              accept={view.accept}
              showUploadList={false}
              disabled={view.disabled}
              beforeUpload={file => view.pick(document.kind, file)}
            >
              <Button
                icon={<UploadCloud size={15} />}
                loading={document.uploading}
              >
                {document.latest
                  ? t('onboarding.replace')
                  : t('onboarding.choose')}
              </Button>
            </Upload>
          </DocumentActions>
        </DocumentCard>
      ))}
    </DocumentGrid>
  );
}
