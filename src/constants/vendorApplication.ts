export type ApplicationDocument =
  | 'AADHAAR_FRONT'
  | 'AADHAAR_BACK'
  | 'SHOP_PROOF'
  | 'VENDOR_PROFILE_IMAGE'
  | 'GST_CERTIFICATE';

export const APPLICATION_DOCUMENTS: ApplicationDocument[] = [
  'AADHAAR_FRONT',
  'AADHAAR_BACK',
  'SHOP_PROOF',
  'VENDOR_PROFILE_IMAGE',
  'GST_CERTIFICATE',
];

export const REQUIRED_DOCUMENTS: ApplicationDocument[] = [
  'AADHAAR_FRONT',
  'AADHAAR_BACK',
  'SHOP_PROOF',
];

/** Older uploads were stored under generic types; read both so nobody is asked twice. */
export const STORED_DOCUMENT_TYPES: Record<ApplicationDocument, string[]> = {
  AADHAAR_FRONT: ['AADHAAR_FRONT', 'ID_PROOF'],
  AADHAAR_BACK: ['AADHAAR_BACK', 'ADDRESS_PROOF'],
  SHOP_PROOF: ['BUSINESS_LICENSE'],
  VENDOR_PROFILE_IMAGE: ['VENDOR_PROFILE_IMAGE', 'OTHER'],
  GST_CERTIFICATE: ['GST_CERTIFICATE'],
};

/** Mirrors the API's verification upload rules. */
export const DOCUMENT_ACCEPT = '.jpg,.jpeg,.png,.pdf';
export const DOCUMENT_MIME_TYPES = [
  'application/pdf',
  'image/jpeg',
  'image/png',
];
export const DOCUMENT_MAX_BYTES = 5 * 1024 * 1024;

export const vendorQueryKey = (userId?: string) => [
  'vendor-application',
  userId,
];
export const vendorDocumentsQueryKey = (vendorId?: string) => [
  'vendor-documents',
  vendorId,
];
