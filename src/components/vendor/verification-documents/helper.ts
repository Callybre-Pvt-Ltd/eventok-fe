import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import { message, Upload } from 'antd';
import { useTranslation } from 'react-i18next';
import {
  APPLICATION_DOCUMENTS,
  DOCUMENT_ACCEPT,
  DOCUMENT_MIME_TYPES,
  STORED_DOCUMENT_TYPES,
  vendorDocumentsQueryKey,
  type ApplicationDocument,
} from '@/constants/vendorApplication';
import { isTooLarge, maxPickedMb } from '@/utils/compress-image';
import { vendorService } from '@/services';

const STATUS_COLORS: Record<string, string> = {
  APPROVED: 'green',
  REJECTED: 'red',
};

/** The documents the API really holds, with one-tap upload or replace for each kind. */
export function useVerificationDocuments(vendorId: string) {
  const { t } = useTranslation();
  const queryClient = useQueryClient();
  const queryKey = vendorDocumentsQueryKey(vendorId);

  const stored = useQuery({
    queryKey,
    queryFn: async () => {
      const res = await vendorService.listVerifications(vendorId);
      if (res.error) throw new Error(res.error);
      return res.data ?? [];
    },
    enabled: Boolean(vendorId),
  });

  const upload = useMutation({
    mutationFn: async ({
      kind,
      file,
    }: {
      kind: ApplicationDocument;
      file: File;
    }) => {
      const res = await vendorService.submitVerification(vendorId, kind, file);
      if (res.error) throw new Error(res.error);
    },
    onSuccess: () => {
      message.success(t('vendor.documentUploaded'));
      return queryClient.invalidateQueries({ queryKey });
    },
    onError: (error: Error) => message.error(error.message),
  });

  const documents = APPLICATION_DOCUMENTS.map(kind => {
    const [latest] = (stored.data ?? [])
      .filter(item => STORED_DOCUMENT_TYPES[kind].includes(item.document_type))
      .sort((a, b) => b.created_at.localeCompare(a.created_at));
    return {
      kind,
      latest: latest ?? null,
      statusKey: latest
        ? `onboarding.status_${latest.status.toLowerCase()}`
        : 'vendor.documentMissing',
      statusColor: latest
        ? STATUS_COLORS[latest.status] ?? 'orange'
        : 'default',
      uploading: upload.isPending && upload.variables.kind === kind,
    };
  });

  const pick = (kind: ApplicationDocument, file: File) => {
    if (!DOCUMENT_MIME_TYPES.includes(file.type)) {
      message.error(t('vendor.becomeVendorFileType', { name: file.name }));
    } else if (isTooLarge(file)) {
      message.error(
        t('vendor.becomeVendorFileSize', {
          name: file.name,
          max: maxPickedMb(file),
        }),
      );
    } else {
      upload.mutate({ kind, file });
    }
    return Upload.LIST_IGNORE;
  };

  return {
    documents,
    accept: DOCUMENT_ACCEPT,
    pick,
    disabled: upload.isPending,
    isLoading: stored.isLoading,
    isError: stored.isError,
    refetch: () => void stored.refetch(),
  };
}
