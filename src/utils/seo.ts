import { SEO_DEFAULT_IMAGE } from '@/constants/seo';
import * as schema from '../../shared/schema.js';

export interface PageSeo {
  title: string;
  description?: string;
  image?: string | null;
  isPrivate?: boolean;
  schema?: Record<string, unknown>[];
}

const SCHEMA_ELEMENT_ID = 'page-schema';

const absoluteUrl = (path: string) =>
  new URL(path, window.location.origin).href;

const setMeta = (key: 'name' | 'property', id: string, content: string) => {
  let element = document.head.querySelector(`meta[${key}="${id}"]`);
  if (!element) {
    element = document.createElement('meta');
    element.setAttribute(key, id);
    document.head.append(element);
  }
  element.setAttribute('content', content);
};

const setCanonical = (href: string) => {
  let element = document.head.querySelector('link[rel="canonical"]');
  if (!element) {
    element = document.createElement('link');
    element.setAttribute('rel', 'canonical');
    document.head.append(element);
  }
  element.setAttribute('href', href);
};

const setSchema = (graph: PageSeo['schema']) => {
  document.getElementById(SCHEMA_ELEMENT_ID)?.remove();
  if (!graph?.length) return;
  const element = document.createElement('script');
  element.id = SCHEMA_ELEMENT_ID;
  element.type = 'application/ld+json';
  element.textContent = JSON.stringify({
    '@context': 'https://schema.org',
    '@graph': graph,
  });
  document.head.append(element);
};

/** Writes one page's title, description, sharing tags and structured data to the head. */
export function applyPageSeo(page: PageSeo) {
  const url = absoluteUrl(window.location.pathname);
  const description = schema.summarize(page.description ?? '');

  document.title = page.title;
  setMeta('name', 'description', description);
  setMeta(
    'name',
    'robots',
    page.isPrivate
      ? 'noindex, nofollow'
      : 'index, follow, max-image-preview:large',
  );
  setMeta('property', 'og:title', page.title);
  setMeta('property', 'og:description', description);
  setMeta('property', 'og:url', url);
  setMeta('property', 'og:image', absoluteUrl(page.image || SEO_DEFAULT_IMAGE));
  setCanonical(url);
  setSchema(page.schema);
}

const origin = () => window.location.origin;

export const organizationSchema = () => schema.organizationSchema(origin());

export const breadcrumbSchema = (trail: schema.PageLink[]) =>
  schema.breadcrumbSchema(origin(), trail);

export const listSchema = (items: schema.PageLink[]) =>
  schema.listSchema(origin(), items);

export const offerSchema = (item: Omit<schema.OfferDetails, 'path'>) =>
  schema.offerSchema(origin(), { ...item, path: window.location.pathname });

export const { faqSchema } = schema;
