import {
  SEO_DEFAULT_IMAGE,
  SEO_DESCRIPTION_LENGTH,
  SITE_NAME,
} from '@/constants/seo';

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

const setSchema = (schema: PageSeo['schema']) => {
  document.getElementById(SCHEMA_ELEMENT_ID)?.remove();
  if (!schema?.length) return;
  const element = document.createElement('script');
  element.id = SCHEMA_ELEMENT_ID;
  element.type = 'application/ld+json';
  element.textContent = JSON.stringify({
    '@context': 'https://schema.org',
    '@graph': schema,
  });
  document.head.append(element);
};

const summarize = (text: string) => {
  const clean = text.replace(/\s+/g, ' ').trim();
  return clean.length > SEO_DESCRIPTION_LENGTH
    ? `${clean.slice(0, SEO_DESCRIPTION_LENGTH - 1).trimEnd()}…`
    : clean;
};

/** Writes one page's title, description, sharing tags and structured data to the head. */
export function applyPageSeo(page: PageSeo) {
  const url = absoluteUrl(window.location.pathname);
  const description = summarize(page.description ?? '');

  document.title = page.title;
  setMeta('name', 'description', description);
  setMeta(
    'name',
    'robots',
    page.isPrivate ? 'noindex, nofollow' : 'index, follow',
  );
  setMeta('property', 'og:title', page.title);
  setMeta('property', 'og:description', description);
  setMeta('property', 'og:url', url);
  setMeta('property', 'og:image', absoluteUrl(page.image || SEO_DEFAULT_IMAGE));
  setCanonical(url);
  setSchema(page.schema);
}

export const organizationSchema = () => [
  {
    '@type': 'Organization',
    name: SITE_NAME,
    url: absoluteUrl('/'),
    logo: absoluteUrl('/logo.webp'),
  },
  { '@type': 'WebSite', name: SITE_NAME, url: absoluteUrl('/') },
];

export const breadcrumbSchema = (trail: { name: string; path: string }[]) => ({
  '@type': 'BreadcrumbList',
  itemListElement: trail.map((item, index) => ({
    '@type': 'ListItem',
    position: index + 1,
    name: item.name,
    item: absoluteUrl(item.path),
  })),
});

export const offerSchema = (item: {
  name: string;
  description: string;
  images: string[];
  price: number;
}) => ({
  '@type': 'Product',
  name: item.name,
  description: summarize(item.description || item.name),
  ...(item.images.length > 0 && { image: item.images.map(absoluteUrl) }),
  offers: {
    '@type': 'Offer',
    price: item.price,
    priceCurrency: 'INR',
    availability: 'https://schema.org/InStock',
    url: absoluteUrl(window.location.pathname),
  },
});
