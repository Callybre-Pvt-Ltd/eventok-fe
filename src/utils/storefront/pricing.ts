import type { CartAddonSelection, CatalogService } from '@/types/catalog';

export function formatPrice(value: number): string {
  return `₹${value.toLocaleString('en-IN')}`;
}

export function discountPercent(service: CatalogService): number {
  if (service.originalPrice <= service.price) return 0;
  return Math.round(
    ((service.originalPrice - service.price) / service.originalPrice) * 100,
  );
}

export function savedAmount(service: CatalogService): number {
  return Math.max(service.originalPrice - service.price, 0);
}

export function addonsSubtotal(addons?: CartAddonSelection[]): number {
  if (!addons?.length) return 0;
  return addons.reduce((sum, a) => sum + a.unitPrice * a.quantity, 0);
}

const BOOKING_AMOUNT_SHARE = 0.2;

/** What the customer pays to hold the date once online payment is on. */
export const bookingAmount = (total: number): number =>
  Math.round(total * BOOKING_AMOUNT_SHARE);

export function cartTotals(
  lines: { service: CatalogService; addons?: CartAddonSelection[] }[],
): { subtotal: number; dueNow: number; dueLater: number } {
  const totals = lines.map(
    line => line.service.price + addonsSubtotal(line.addons),
  );
  const subtotal = totals.reduce((sum, total) => sum + total, 0);
  const dueNow = totals.reduce((sum, total) => sum + bookingAmount(total), 0);
  return { subtotal, dueNow, dueLater: subtotal - dueNow };
}
