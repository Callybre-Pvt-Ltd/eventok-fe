import { useState } from 'react';
import { message } from 'antd';
import { useTranslation } from 'react-i18next';
import { useApplicationDocuments } from '@/components/vendor/application-documents/helper';
import type { VendorPrivate } from '@/types';

const TONES = {
  pending: 'info',
  under_review: 'info',
  approved: 'success',
  rejected: 'error',
} as const;

export function useApplicationStatus(vendor: VendorPrivate) {
  const { t } = useTranslation();
  const documents = useApplicationDocuments(vendor.id);
  const [showErrors, setShowErrors] = useState(false);

  // Only after the list has loaded: an unknown list must not read as "missing".
  const [askedForDocuments, setAskedForDocuments] = useState(false);
  const known = !documents.storedLoading && !documents.storedFailed;
  const needsDocuments =
    (vendor.status === 'pending' || vendor.status === 'under_review') &&
    known &&
    (askedForDocuments || documents.missing.length > 0);

  const upload = async () => {
    if (documents.missing.length > 0) {
      setShowErrors(true);
      return;
    }
    setAskedForDocuments(true);
    if (await documents.uploadAll(vendor.id)) {
      setAskedForDocuments(false);
      message.success(t('onboarding.documentsSaved'));
    } else {
      message.error(t('onboarding.uploadFailed'));
    }
  };

  return {
    t,
    tone: TONES[vendor.status],
    documents,
    needsDocuments:
      needsDocuments || (documents.hasNewFiles && vendor.status !== 'approved'),
    showErrors,
    upload,
  };
}
