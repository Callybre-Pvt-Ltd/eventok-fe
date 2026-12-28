import { EMPTY_SERVICE, type ServiceFormValues } from '@/utils/vendor-services';

export interface ServiceDraft {
  serviceId: string | null;
  values: ServiceFormValues;
}

const draftKey = (vendorId: string) => `eventok_draft_${vendorId}`;

export function readServiceDraft(vendorId: string): ServiceDraft | null {
  try {
    const saved = JSON.parse(
      localStorage.getItem(draftKey(vendorId)) ?? 'null',
    );
    if (!saved?.values) return null;
    return {
      serviceId: saved.serviceId ?? null,
      values: { ...EMPTY_SERVICE, ...saved.values },
    };
  } catch {
    return null;
  }
}

export function saveServiceDraft(vendorId: string, draft: ServiceDraft): void {
  try {
    localStorage.setItem(draftKey(vendorId), JSON.stringify(draft));
  } catch {
    // Storage can be full or blocked; the API copy is still saved step by step.
  }
}

export function clearServiceDraft(vendorId: string): void {
  try {
    localStorage.removeItem(draftKey(vendorId));
  } catch {
    // Nothing to clear when storage is blocked.
  }
}
