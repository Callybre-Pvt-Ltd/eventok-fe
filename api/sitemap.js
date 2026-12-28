import { guides } from '../shared/guides.js';
import { escapeMarkup } from '../shared/page-html.js';
import { fetchAll } from './_catalog.js';

const STATIC_PATHS = [
  '/',
  '/event-organisers-in-india',
  '/shop',
  '/packages',
  '/one-click-booking',
  '/become-a-vendor',
  '/about',
  '/faq',
  '/contact',
];

const settledOr = (result, fallback) =>
  result.status === 'fulfilled' ? result.value : fallback;

export async function GET(request) {
  const { origin } = new URL(request.url);
  const results = await Promise.allSettled([
    fetchAll('/categories'),
    fetchAll('/services'),
    fetchAll('/packages'),
  ]);
  const [categories, services, packages] = results.map(result =>
    settledOr(result, []),
  );
  const isComplete = results.every(result => result.status === 'fulfilled');

  const paths = [
    ...STATIC_PATHS,
    ...categories
      .filter(
        category =>
          category.is_active &&
          (category.service_count > 0 || guides[category.slug]),
      )
      .map(category => `/category/${encodeURIComponent(category.slug)}`),
    ...services.map(service => `/product/${service.id}`),
    ...packages.map(item => `/packages/${item.id}`),
  ];
  const urls = paths
    .map(path => `  <url><loc>${escapeMarkup(origin + path)}</loc></url>`)
    .join('\n');

  return new Response(
    `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls}\n</urlset>\n`,
    {
      headers: {
        'Content-Type': 'application/xml; charset=utf-8',
        'Cache-Control': isComplete
          ? 'public, s-maxage=3600, stale-while-revalidate=86400'
          : 'no-store',
      },
    },
  );
}
