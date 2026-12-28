/** Structured data for search engines, shared by the web app and the server-made pages. */
export const SITE_NAME = 'EventOK';
export const DESCRIPTION_LENGTH = 160;

export const summarize = (text, length = DESCRIPTION_LENGTH) => {
  const clean = String(text ?? '')
    .replace(/\s+/g, ' ')
    .trim();
  return clean.length > length
    ? `${clean.slice(0, length - 1).trimEnd()}…`
    : clean;
};

const absolute = (origin, path) => new URL(path, origin).href;

export const organizationSchema = origin => [
  {
    '@type': 'Organization',
    '@id': absolute(origin, '/#organization'),
    name: SITE_NAME,
    url: absolute(origin, '/'),
    logo: absolute(origin, '/logo.webp'),
    description:
      'Online marketplace to find and book event decorators, caterers, photographers and other event services in India.',
    areaServed: { '@type': 'Country', name: 'India' },
  },
  {
    '@type': 'WebSite',
    '@id': absolute(origin, '/#website'),
    name: SITE_NAME,
    url: absolute(origin, '/'),
    inLanguage: 'en-IN',
    publisher: { '@id': absolute(origin, '/#organization') },
    potentialAction: {
      '@type': 'SearchAction',
      target: {
        '@type': 'EntryPoint',
        urlTemplate: `${absolute(origin, '/shop')}?q={search_term_string}`,
      },
      'query-input': 'required name=search_term_string',
    },
  },
];

export const breadcrumbSchema = (origin, trail) => ({
  '@type': 'BreadcrumbList',
  itemListElement: trail.map((item, index) => ({
    '@type': 'ListItem',
    position: index + 1,
    name: item.name,
    item: absolute(origin, item.path),
  })),
});

export const faqSchema = faqs => ({
  '@type': 'FAQPage',
  mainEntity: faqs.map(({ question, answer }) => ({
    '@type': 'Question',
    name: question,
    acceptedAnswer: { '@type': 'Answer', text: answer },
  })),
});

export const listSchema = (origin, items) => ({
  '@type': 'ItemList',
  itemListElement: items.map((item, index) => ({
    '@type': 'ListItem',
    position: index + 1,
    name: item.name,
    url: absolute(origin, item.path),
  })),
});

export const offerSchema = (origin, item) => ({
  '@type': 'Product',
  name: item.name,
  description: summarize(item.description || item.name),
  ...(item.category && { category: item.category }),
  ...(item.images.length > 0 && {
    image: item.images.map(image => absolute(origin, image)),
  }),
  offers: {
    '@type': 'Offer',
    price: item.price,
    priceCurrency: 'INR',
    availability: 'https://schema.org/InStock',
    areaServed: { '@type': 'Country', name: 'India' },
    url: absolute(origin, item.path),
  },
});
