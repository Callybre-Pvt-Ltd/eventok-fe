/** Estimates shown before the API returns its own numbers. */
export const COMMISSION_PERCENT = 3;
export const ADVANCE_PERCENT = 20;

/** Mirrors the API's service validation. */
export const SERVICE_LIMITS = {
  title: 150,
  description: 2000,
  listItems: 20,
  listItem: 240,
  itemName: 150,
  itemMeta: 60,
  imageMb: 25,
  customizableElements: 8,
} as const;

export const PACKAGE_NAME_LIMIT = 150;

export const SERVICE_IMAGE_TYPES = ['image/jpeg', 'image/png', 'image/webp'];

export const CANCEL_WINDOWS = ['24 hours', '48 hours', '72 hours', '7 days'];
export const DEFAULT_CANCEL_WINDOW = '48 hours';

export const vendorServicesQueryKey = (vendorId: string) => [
  'vendor',
  'services',
  vendorId,
];
export const vendorPackagesQueryKey = (vendorId: string) => [
  'vendor-packages',
  vendorId,
];
export const serviceImagesQueryKey = (serviceId: string) => [
  'vendor',
  'service-images',
  serviceId,
];

/** Everything that shows a vendor's services, to refresh after any change. */
export const SERVICE_CHANGE_QUERIES = [
  ['vendor', 'services'],
  ['vendor', 'service-images'],
  ['vendor-packages'],
  ['storefront'],
  ['marketplace'],
];
