import type { TFunction } from 'i18next';
import { BUDGET_PRESETS } from '@/constants/one-click-booking';
import type { ConsolidatedItemInput, SmartPackage } from '@/types';
import type { CatalogService } from '@/types/catalog';
import type {
  OneClickEventDetails,
  OneClickSelection,
} from '@/types/one-click-booking';
import { formatPrice } from '@/utils/storefront/pricing';

const ADVANCE_SHARE = 0.2;

export const advanceOf = (total: number): number =>
  Math.round(total * ADVANCE_SHARE);

export const budgetLimit = (id: string): number | null =>
  BUDGET_PRESETS.find(preset => preset.id === id)?.max ?? null;

export const budgetOptions = (t: TFunction) =>
  BUDGET_PRESETS.map(({ id, max }) => ({
    value: id as string,
    label:
      max === null
        ? t('planner.priceAny')
        : t('storefront.budgetUnder', { amount: formatPrice(max) }),
  }));

export const selectionLineTotal = (item: OneClickSelection): number =>
  item.addons.reduce(
    (sum, addon) => sum + addon.unitPrice * addon.quantity,
    item.price,
  );

export const toBookingItems = (
  items: OneClickSelection[],
): ConsolidatedItemInput[] =>
  items.map(item => {
    const notes = item.notes.trim();
    return {
      service_id: item.itemType === 'service' ? item.id : undefined,
      package_id: item.itemType === 'package' ? item.id : undefined,
      addons: item.addons.map(addon => ({
        addon_id: addon.addonId,
        quantity: addon.quantity,
      })),
      customizations: notes ? { customer_preference: notes } : undefined,
      notes: notes || undefined,
    };
  });

/** Identifies the exact plan an availability answer was given for. */
export const planKey = (
  items: OneClickSelection[],
  details: OneClickEventDetails,
): string =>
  JSON.stringify([
    items.map(item => [item.id, item.addons.map(addon => addon.addonId)]),
    details.eventDate,
    details.eventType,
    details.city,
    details.state,
    details.guestCount,
  ]);

export const selectionFromService = (
  service: CatalogService,
  fallbackCategory: string,
): OneClickSelection => ({
  key: `service-${service.id}`,
  itemType: 'service',
  id: service.id,
  title: service.title,
  categoryName: service.tags[0] || fallbackCategory,
  price: service.price,
  advanceAmount: service.bookingAmount,
  imageUrl: service.images[0] ?? null,
  addons: [],
  notes: '',
});

/** A package the vendor sells as one item. */
export const selectionFromPackage = (
  pkg: SmartPackage,
  packageId: string,
  categoryName: string,
): OneClickSelection => {
  const total = Number(pkg.estimated_total) || 0;
  return {
    key: `package-${packageId}`,
    itemType: 'package',
    id: packageId,
    title: pkg.name,
    categoryName,
    price: total,
    advanceAmount: Number(pkg.advance_amount) || advanceOf(total),
    imageUrl: pkg.services[0]?.image_url ?? null,
    addons: [],
    notes: '',
  };
};

/** The same package opened up, so each service can be changed on its own. */
export const selectionsFromPackageServices = (
  pkg: SmartPackage,
): OneClickSelection[] =>
  pkg.services.map(item => {
    const price = Number(item.customer_price) || 0;
    return {
      key: `service-${item.service_id}`,
      itemType: 'service',
      id: item.service_id,
      title: item.title,
      categoryName: item.category_name || item.slot_label,
      price,
      advanceAmount: advanceOf(price),
      imageUrl: item.image_url,
      addons: [],
      notes: '',
    };
  });
