type Schema = Record<string, unknown>;

export interface PageLink {
  name: string;
  path: string;
}

export interface OfferDetails extends PageLink {
  description: string;
  images: string[];
  price: number;
  category?: string;
}

export const SITE_NAME: string;
export const DESCRIPTION_LENGTH: number;
export function summarize(text: string | null, length?: number): string;
export function organizationSchema(origin: string): Schema[];
export function breadcrumbSchema(origin: string, trail: PageLink[]): Schema;
export function faqSchema(faqs: { question: string; answer: string }[]): Schema;
export function listSchema(origin: string, items: PageLink[]): Schema;
export function offerSchema(origin: string, item: OfferDetails): Schema;
