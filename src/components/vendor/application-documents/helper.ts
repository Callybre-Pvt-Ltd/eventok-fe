import { useCallback, useMemo, useState } from 'react';
import { useQuery, useQueryClient } from '@tanstack/react-query';
import { message, Upload } from 'antd';
import type { UploadFile, UploadProps } from 'antd';
import { useTranslation } from 'react-i18next';
import {
  APPLICATION_DOCUMENTS,
  DOCUMENT_ACCEPT,
  DOCUMENT_MIME_TYPES,
  REQUIRED_DOCUMENTS,
  STORED_DOCUMENT_TYPES,
  vendorDocumentsQueryKey,
  type ApplicationDocument,
} from '@/constants/vendorApplication';
import { isTooLarge, maxPickedMb } from '@/utils/compress-image';
import { vendorService } from '@/services/vendorService';

type Files = Partial<Record<ApplicationDocument, UploadFile>>;

/** Picks, checks and uploads verification documents; a failed one can be retried alone. */
export function useApplicationDocuments(vendorId?: string) {
  const { t } = useTranslation();
  const queryClient = useQueryClient();
  const [files, setFiles] = useState<Files>({});
  const [uploading, setUploading] = useState(false);

  const stored = useQuery({
    queryKey: vendorDocumentsQueryKey(vendorId),
    queryFn: async () => {
      const res = await vendorService.listVerifications(vendorId ?? '');
      if (res.error) throw new Error(res.error);
      return res.data ?? [];
    },
    enabled: Boolean(vendorId),
  });

  const storedKinds = useMemo(
    () =>
      new Set(
        APPLICATION_DOCUMENTS.filter(kind =>
          (stored.data ?? []).some(document =>
            STORED_DOCUMENT_TYPES[kind].includes(document.document_type),
          ),
        ),
      ),
    [stored.data],
  );

  const uploadProps = useCallback(
    (kind: ApplicationDocument): UploadProps => ({
      accept: DOCUMENT_ACCEPT,
      maxCount: 1,
      disabled: uploading,
      fileList: files[kind] ? [files[kind]] : [],
      beforeUpload: file => {
        if (!DOCUMENT_MIME_TYPES.includes(file.type)) {
          message.error(t('vendor.becomeVendorFileType', { name: file.name }));
          return Upload.LIST_IGNORE;
        }
        if (isTooLarge(file)) {
          message.error(
            t('vendor.becomeVendorFileSize', {
              name: file.name,
              max: maxPickedMb(file),
            }),
          );
          return Upload.LIST_IGNORE;
        }
        return false;
      },
      onChange: ({ fileList }) =>
        setFiles(current => ({ ...current, [kind]: fileList.at(-1) })),
    }),
    [files, t, uploading],
  );

  const missing = REQUIRED_DOCUMENTS.filter(
    kind => !files[kind] && !storedKinds.has(kind),
  );

  /** Uploads everything not yet confirmed by the API; true when nothing failed. */
  const uploadAll = useCallback(
    async (targetVendorId: string): Promise<boolean> => {
      const pending = APPLICATION_DOCUMENTS.filter(
        kind => files[kind]?.originFileObj && files[kind]?.status !== 'done',
      );
      const mark = (
        kind: ApplicationDocument,
        status: UploadFile['status'],
        response?: string,
      ) =>
        setFiles(current => {
          const file = current[kind];
          return file
            ? { ...current, [kind]: { ...file, status, response } }
            : current;
        });

      setUploading(true);
      const results = await Promise.all(
        pending.map(async kind => {
          mark(kind, 'uploading');
          const res = await vendorService.submitVerification(
            targetVendorId,
            kind,
            files[kind]?.originFileObj as File,
          );
          mark(kind, res.error ? 'error' : 'done', res.error ?? undefined);
          return !res.error;
        }),
      );
      setUploading(false);
      await queryClient.invalidateQueries({
        queryKey: vendorDocumentsQueryKey(targetVendorId),
      });
      return results.every(Boolean);
    },
    [files, queryClient],
  );

  return {
    storedKinds,
    storedLoading: stored.isLoading,
    storedFailed: stored.isError,
    missing,
    hasNewFiles: APPLICATION_DOCUMENTS.some(
      kind => files[kind] && files[kind]?.status !== 'done',
    ),
    failedKinds: APPLICATION_DOCUMENTS.filter(
      kind => files[kind]?.status === 'error',
    ),
    uploading,
    uploadProps,
    uploadAll,
  };
}

export type ApplicationDocumentsState = ReturnType<
  typeof useApplicationDocuments
>;
