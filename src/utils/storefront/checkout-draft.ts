/**
 * Draft persistence in sessionStorage so shoppers never lose entered event details
 * or service selections when redirected through authentication.
 */

const CHECKOUT_DRAFT_KEY = 'eventok_checkout_draft';
const ONE_CLICK_DRAFT_KEY = 'eventok_one_click_draft';

function writeSessionDraft(key: string, draft: unknown): void {
  try {
    sessionStorage.setItem(key, JSON.stringify(draft));
  } catch {
    // Private mode / blocked storage: convenience only.
  }
}

function readSessionDraft<T>(key: string): Partial<T> | null {
  try {
    const raw = sessionStorage.getItem(key);
    if (!raw) return null;
    const parsed: unknown = JSON.parse(raw);
    if (!parsed || typeof parsed !== 'object') return null;
    return parsed as Partial<T>;
  } catch {
    return null;
  }
}

function removeSessionDraft(key: string): void {
  try {
    sessionStorage.removeItem(key);
  } catch {
    // Nothing to do.
  }
}

export const saveCheckoutDraft = (draft: unknown): void =>
  writeSessionDraft(CHECKOUT_DRAFT_KEY, draft);

export const readCheckoutDraft = <T>(): Partial<T> | null =>
  readSessionDraft<T>(CHECKOUT_DRAFT_KEY);

export const clearCheckoutDraft = (): void =>
  removeSessionDraft(CHECKOUT_DRAFT_KEY);

export const saveOneClickDraft = (draft: unknown): void =>
  writeSessionDraft(ONE_CLICK_DRAFT_KEY, draft);

export const readOneClickDraft = <T>(): Partial<T> | null =>
  readSessionDraft<T>(ONE_CLICK_DRAFT_KEY);

export const clearOneClickDraft = (): void =>
  removeSessionDraft(ONE_CLICK_DRAFT_KEY);
