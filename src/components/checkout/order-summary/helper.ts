import type { CartLine, CatalogService } from '@/types/catalog';

export interface OrderSummaryProps {
  lines: (CartLine & { service: CatalogService })[];
  totals: { subtotal: number; dueNow: number; dueLater: number };
  /** Why the last attempt failed, in words the customer can act on. */
  failure: string | null;
  submitting: boolean;
  isSignedIn: boolean;
  onSubmit: () => void;
}
