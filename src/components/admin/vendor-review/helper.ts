import { useState } from 'react';
import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import { message } from 'antd';
import { useTranslation } from 'react-i18next';
import { vendorService } from '@/services';
import type { ServiceResponse, VendorPrivate } from '@/types';
import { formatDate } from '@/utils/admin/format';

type Decision = 'approve' | 'reject' | 'reopen';

const SUCCESS_KEYS: Record<Decision, string> = {
  approve: 'admin.vendorApproved',
  reject: 'admin.vendorRejected',
  reopen: 'admin.vendorReopened',
};

/** Everything a decision changes: the list, the counters, the charts and this vendor. */
const AFFECTED_QUERIES = [
  'admin-vendors',
  'admin-stats',
  'admin-vendor-analytics',
  'admin-vendor-kyc',
  'admin-vendor-docs',
];

const unwrap = async <T>(request: Promise<ServiceResponse<T>>): Promise<T> => {
  const res = await request;
  if (res.error || res.data === null) throw new Error(res.error ?? '');
  return res.data;
};

const isPdf = (url: string) => /\.pdf(\?|$)/i.test(url);

export function useVendorReview(vendor: VendorPrivate, onClose: () => void) {
  const { t } = useTranslation();
  const queryClient = useQueryClient();
  const [rejecting, setRejecting] = useState(false);
  const [rejectReason, setRejectReason] = useState('');

  const kycQuery = useQuery({
    queryKey: ['admin-vendor-kyc', vendor.id],
    queryFn: () => unwrap(vendorService.getVendorKyc(vendor.id)),
  });
  const docsQuery = useQuery({
    queryKey: ['admin-vendor-docs', vendor.id],
    queryFn: () => unwrap(vendorService.listVerifications(vendor.id)),
  });

  const decision = useMutation({
    mutationFn: (kind: Decision) => {
      if (kind === 'approve')
        return unwrap(vendorService.approveVendor(vendor.id));
      if (kind === 'reopen')
        return unwrap(vendorService.reopenVendor(vendor.id));
      return unwrap(vendorService.rejectVendor(vendor.id, rejectReason.trim()));
    },
    onSuccess: async (_data, kind) => {
      message.success(t(SUCCESS_KEYS[kind], { name: vendor.businessName }));
      const refreshed = Promise.all(
        AFFECTED_QUERIES.map(key =>
          queryClient.invalidateQueries({ queryKey: [key] }),
        ),
      );
      if (kind !== 'reopen') onClose();
      await refreshed;
    },
    onError: (error: Error) => message.error(error.message),
  });

  const kyc = kycQuery.data;
  const documents = docsQuery.data ?? [];
  const isLoaded = kycQuery.isSuccess && docsQuery.isSuccess;

  const missing = isLoaded
    ? [
        !kyc?.aadhaar_number && t('admin.aadhaar'),
        !kyc?.pan_number && t('admin.pan'),
        documents.length === 0 && t('admin.documents'),
      ].filter((item): item is string => Boolean(item))
    : [];

  const orMissing = (value: string | null | undefined) =>
    value || t('admin.notProvided');

  const businessFields = [
    {
      label: t('admin.applicationDate'),
      value: formatDate(vendor.createdAt),
    },
    {
      label: t('admin.experience'),
      value: vendor.experience
        ? t('admin.experienceYears', { count: vendor.experience })
        : t('admin.notProvided'),
    },
    {
      label: t('admin.location'),
      value: orMissing([vendor.city, vendor.state].filter(Boolean).join(', ')),
    },
    { label: t('admin.address'), value: orMissing(vendor.address) },
    {
      label: t('admin.description'),
      value: orMissing(vendor.description),
      wide: true,
    },
  ];

  const kycFields = [
    { label: t('admin.ownerName'), value: orMissing(kyc?.owner_name) },
    { label: t('admin.mobileNumber'), value: orMissing(kyc?.mobile_number) },
    { label: t('admin.aadhaar'), value: orMissing(kyc?.aadhaar_number) },
    { label: t('admin.pan'), value: orMissing(kyc?.pan_number) },
    { label: t('admin.gstin'), value: orMissing(kyc?.gstin) },
  ];

  return {
    isWaiting: vendor.status === 'pending' || vendor.status === 'under_review',
    isRejected: vendor.status === 'rejected',
    isLoading: kycQuery.isLoading || docsQuery.isLoading,
    error: kycQuery.error ?? docsQuery.error,
    refetch: () => {
      void kycQuery.refetch();
      void docsQuery.refetch();
    },
    businessFields,
    kycFields,
    missing,
    documents: documents.map(doc => ({
      id: doc.id,
      url: doc.file_url,
      label: t(`admin.documentTypes.${doc.document_type}`, {
        defaultValue: doc.document_type.replace(/_/g, ' '),
      }),
      isImage: !isPdf(doc.file_url),
    })),
    rejecting,
    startRejecting: () => setRejecting(true),
    stopRejecting: () => setRejecting(false),
    rejectReason,
    setRejectReason,
    decide: decision.mutate,
    pendingDecision: decision.isPending ? decision.variables : null,
  };
}
