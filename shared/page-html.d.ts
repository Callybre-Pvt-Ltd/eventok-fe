import type { Guide } from './guides.js';
import type { PageLink } from './schema.js';

export interface PageSection {
  heading?: string;
  text?: string;
  items?: string[];
  ordered?: boolean;
  links?: (PageLink & { note?: string })[];
  faqs?: { question: string; answer: string }[];
}

export interface PageContent {
  heading: string;
  trail?: PageLink[];
  intro?: string;
  image?: string;
  /** One of our own photos, shown wide behind the heading. */
  photo?: string;
  price?: string;
  sections?: PageSection[];
}

export interface PageDetails {
  origin: string;
  path: string;
  title: string;
  description?: string;
  image?: string;
  isHidden?: boolean;
  schema?: Record<string, unknown>[];
  content?: string;
  data?: Record<string, unknown>;
}

export function escapeMarkup(value: unknown): string;
export function pageTitle(title: string): string;
export function renderPage(shell: string, page: PageDetails): string;
export function pageContent(content: PageContent): string;
export function guideSections(guide: Guide): PageSection[];
