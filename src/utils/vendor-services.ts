import {
  ADVANCE_PERCENT,
  CANCEL_WINDOWS,
  COMMISSION_PERCENT,
  DEFAULT_CANCEL_WINDOW,
} from '@/constants/vendor-services';
import type { VendorApiService } from '@/services/vendorService';
import type { IncludedItem } from '@/types/catalog';

export interface ServiceFormValues {
  categoryId: string;
  title: string;
  description: string;
  price: number | null;
  includedItems: IncludedItem[];
  goodToKnow: string[];
  /** The vendor's own terms; the free-cancellation line is kept in `cancelWindow`. */
  extraTerms: string[];
  /** Empty when the saved policy names no free-cancellation window. */
  cancelWindow: string;
}

export interface PriceBreakdownValues {
  base: number;
  commission: number;
  customerTotal: number;
  advance: number;
  remaining: number;
}

export const EMPTY_SERVICE: ServiceFormValues = {
  categoryId: '',
  title: '',
  description: '',
  price: null,
  includedItems: [],
  goodToKnow: [],
  extraTerms: [],
  cancelWindow: DEFAULT_CANCEL_WINDOW,
};

const WINDOW_LINE =
  /^Free cancellation up to (.+?) before (?:the )?event\b.*$/i;

/** Stored with the service and shown to customers, so it is data and not UI copy. */
export const cancelWindowLine = (window: string): string =>
  `Free cancellation up to ${window} before event (100% full refund).`;

/** Splits a saved policy into the chosen window and the vendor's other terms. */
export function readCancellationPolicy(lines: string[] = []): {
  cancelWindow: string;
  extraTerms: string[];
} {
  const saved = lines.find(line => WINDOW_LINE.test(line));
  return {
    cancelWindow: saved?.match(WINDOW_LINE)?.[1] ?? '',
    extraTerms: lines.filter(line => !WINDOW_LINE.test(line)),
  };
}

/** A window saved outside the standard list must stay selectable. */
export const cancelWindowOptions = (current: string): string[] =>
  !current || CANCEL_WINDOWS.includes(current)
    ? CANCEL_WINDOWS
    : [...CANCEL_WINDOWS, current];

export function readIncludedItems(
  structured?: IncludedItem[],
  legacy?: string[],
): IncludedItem[] {
  if (structured?.length) {
    return structured.map(item => ({
      name: item.name,
      quantity: item.quantity ?? null,
      category: item.category ?? null,
    }));
  }
  return (legacy ?? []).map(line => {
    const [quantity, name, ...rest] = line.split('·').map(part => part.trim());
    return quantity && name && rest.length === 0
      ? { name, quantity, category: null }
      : { name: line, quantity: null, category: null };
  });
}

const cleanIncludedItems = (items: IncludedItem[]): IncludedItem[] =>
  items
    .filter(item => item.name.trim())
    .map(item => ({
      name: item.name.trim(),
      quantity: item.quantity?.trim() || null,
      category: item.category?.trim() || null,
    }));

const cleanLines = (lines: string[]) =>
  lines.map(line => line.trim()).filter(Boolean);

export const toFormValues = (service: VendorApiService): ServiceFormValues => ({
  categoryId: service.category_id,
  title: service.title,
  description: service.description ?? '',
  price: Number(service.starting_price) || null,
  includedItems: readIncludedItems(
    service.included_items,
    service.whats_included,
  ),
  goodToKnow: service.good_to_know ?? [],
  ...readCancellationPolicy(service.cancellation_policy),
});

export function toServicePayload(values: ServiceFormValues) {
  const items = cleanIncludedItems(values.includedItems);
  return {
    category_id: values.categoryId,
    title: values.title.trim(),
    description: values.description.trim(),
    starting_price: values.price ?? 0,
    included_items: items,
    whats_included: items.map(item =>
      item.quantity ? `${item.quantity} · ${item.name}` : item.name,
    ),
    good_to_know: cleanLines(values.goodToKnow),
    cancellation_policy: [
      ...(values.cancelWindow ? [cancelWindowLine(values.cancelWindow)] : []),
      ...cleanLines(values.extraTerms),
    ],
  };
}

const withAdvance = (
  base: number,
  commission: number,
  customerTotal: number,
): PriceBreakdownValues => {
  const advance = Math.round((customerTotal * ADVANCE_PERCENT) / 100);
  return {
    base,
    commission,
    customerTotal,
    advance,
    remaining: customerTotal - advance,
  };
};

export function estimatePrice(price: number | null): PriceBreakdownValues {
  const base = price ?? 0;
  const commission = Math.round((base * COMMISSION_PERCENT) / 100);
  return withAdvance(base, commission, base + commission);
}

/** Uses the API's own numbers when it has sent them. */
export function servicePrice(service: VendorApiService): PriceBreakdownValues {
  const base = Number(service.starting_price) || 0;
  const estimate = estimatePrice(base);
  return withAdvance(
    base,
    Number(service.commission_amount ?? estimate.commission),
    Number(service.customer_price ?? estimate.customerTotal),
  );
}
