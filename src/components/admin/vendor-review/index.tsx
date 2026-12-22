import { Alert, Button, Input, Popconfirm } from 'antd';
import { FileText, ShieldCheck } from 'lucide-react';
import { useTranslation } from 'react-i18next';
import { ErrorState } from '@/components/global/error-state';
import { LoadingState } from '@/components/global/loading-state';
import { AdminStatusBadge } from '@/components/ui/admin-table';
import {
  Field,
  FieldLabel,
  FormModal,
  Section,
  SectionLabel,
} from '@/components/ui/form-modal';
import type { VendorPrivate } from '@/types';
import { useVendorReview } from './helper';
import {
  Detail,
  DetailGrid,
  DetailLabel,
  DetailValue,
  DocLink,
  DocList,
  DocPreview,
  MutedText,
} from './styled';

interface VendorReviewProps {
  vendor: VendorPrivate;
  onClose: () => void;
}

/** One vendor application: what was submitted, and the decisions an admin can take on it. */
export function VendorReview({ vendor, onClose }: VendorReviewProps) {
  const { t } = useTranslation();
  const {
    isWaiting,
    isRejected,
    isLoading,
    error,
    refetch,
    businessFields,
    kycFields,
    missing,
    documents,
    rejecting,
    startRejecting,
    stopRejecting,
    rejectReason,
    setRejectReason,
    decide,
    pendingDecision,
  } = useVendorReview(vendor, onClose);

  const isBusy = pendingDecision !== null;

  const approveButton = (
    <Popconfirm
      title={t('admin.approveVendorTitle')}
      description={
        missing.length > 0
          ? t('admin.approveVendorIncomplete', { items: missing.join(', ') })
          : t('admin.approveVendorPrompt')
      }
      okText={t('admin.approve')}
      cancelText={t('admin.cancel')}
      onConfirm={() => decide('approve')}
      disabled={isBusy || isLoading}
    >
      <Button
        type="primary"
        loading={pendingDecision === 'approve'}
        disabled={isBusy || isLoading}
      >
        {t('admin.approve')}
      </Button>
    </Popconfirm>
  );

  const rejectFooter = (
    <>
      <Button onClick={stopRejecting} disabled={isBusy}>
        {t('admin.back')}
      </Button>
      <Button
        danger
        type="primary"
        disabled={!rejectReason.trim()}
        loading={pendingDecision === 'reject'}
        onClick={() => decide('reject')}
      >
        {t('admin.confirmReject')}
      </Button>
    </>
  );

  const decisionFooter = (
    <>
      {isWaiting && (
        <Button danger onClick={startRejecting} disabled={isBusy}>
          {t('admin.reject')}
        </Button>
      )}
      {isRejected && (
        <Button
          loading={pendingDecision === 'reopen'}
          disabled={isBusy}
          onClick={() => decide('reopen')}
        >
          {t('admin.reopenVendor')}
        </Button>
      )}
      {isWaiting || isRejected ? (
        approveButton
      ) : (
        <Button onClick={onClose}>{t('admin.close')}</Button>
      )}
    </>
  );

  const renderDetails = (fields: typeof businessFields | typeof kycFields) => (
    <DetailGrid>
      {fields.map(field => (
        <Detail key={field.label} $wide={'wide' in field && field.wide}>
          <DetailLabel>{field.label}</DetailLabel>
          <DetailValue>{field.value}</DetailValue>
        </Detail>
      ))}
    </DetailGrid>
  );

  return (
    <FormModal
      open
      onClose={onClose}
      icon={ShieldCheck}
      title={vendor.businessName}
      subtitle={t(
        isWaiting ? 'admin.reviewSubtitleWaiting' : 'admin.reviewSubtitle',
      )}
      width={680}
      bodyMaxHeight={500}
      footer={rejecting && isWaiting ? rejectFooter : decisionFooter}
    >
      {rejecting && isWaiting ? (
        <Field>
          <FieldLabel>{t('admin.rejectReasonLabel')}</FieldLabel>
          <Input.TextArea
            rows={4}
            autoFocus
            maxLength={1000}
            value={rejectReason}
            onChange={event => setRejectReason(event.target.value)}
            placeholder={t('admin.rejectReasonPlaceholder')}
          />
          <MutedText>{t('admin.rejectReasonHint')}</MutedText>
        </Field>
      ) : (
        <>
          <div>
            <AdminStatusBadge
              status={vendor.status}
              label={t(`admin.statuses.${vendor.status}`)}
            />
          </div>
          {isRejected && (
            <Alert
              type="error"
              showIcon
              title={t('admin.rejectedBecause')}
              description={
                vendor.rejectionReason || t('admin.rejectedNoReason')
              }
            />
          )}
          {missing.length > 0 && vendor.status !== 'approved' && (
            <Alert
              type="warning"
              showIcon
              title={t('admin.applicationIncomplete')}
              description={t('admin.applicationMissing', {
                items: missing.join(', '),
              })}
            />
          )}

          <Section>
            <SectionLabel>{t('admin.businessDetails')}</SectionLabel>
            {renderDetails(businessFields)}
          </Section>

          {isLoading ? (
            <LoadingState />
          ) : error ? (
            <ErrorState message={error.message} onRetry={refetch} />
          ) : (
            <>
              <Section>
                <SectionLabel>{t('admin.kycDetails')}</SectionLabel>
                {renderDetails(kycFields)}
              </Section>
              <Section>
                <SectionLabel>{t('admin.documents')}</SectionLabel>
                {documents.length === 0 ? (
                  <MutedText>{t('admin.noDocuments')}</MutedText>
                ) : (
                  <DocList>
                    {documents.map(doc => (
                      <DocLink
                        key={doc.id}
                        href={doc.url}
                        target="_blank"
                        rel="noreferrer"
                      >
                        <DocPreview>
                          {doc.isImage ? (
                            <img src={doc.url} alt="" />
                          ) : (
                            <FileText size={28} />
                          )}
                        </DocPreview>
                        {doc.label}
                      </DocLink>
                    ))}
                  </DocList>
                )}
              </Section>
            </>
          )}
        </>
      )}
    </FormModal>
  );
}
