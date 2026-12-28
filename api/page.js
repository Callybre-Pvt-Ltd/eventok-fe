import {
  escapeMarkup,
  guideSections,
  pageContent,
  renderPage,
} from '../shared/page-html.js';
import { guides } from '../shared/guides.js';
import {
  breadcrumbSchema,
  faqSchema,
  listSchema,
  offerSchema,
} from '../shared/schema.js';
import { ApiError, fetchFromApi, formatPrice, priceOf } from './_catalog.js';

/** A visitor is waiting: past this the plain app opens and loads its own data. */
const API_TIMEOUT_MS = 3_000;
const SHELL_TIMEOUT_MS = 5_000;
/** Longer lists are cheaper for the app to request than to carry inside the page. */
const MAX_DATA_LENGTH = 60_000;
const CATEGORIES_PATH = '/categories?page=1&page_size=100';
const HOME = { name: 'Home', path: '/' };
const SHOP = { name: 'All services', path: '/shop' };

const read = path => fetchFromApi(path, API_TIMEOUT_MS);
const optional = promise => promise.catch(() => undefined);

const serviceLink = service => ({
  name: service.title,
  path: `/product/${service.id}`,
  note: formatPrice(priceOf(service)),
});

/** Only the answers that arrived, by the path the web app will ask for. */
const answers = entries =>
  Object.fromEntries(entries.filter(([, value]) => value !== undefined));

const NEXT_STEPS = {
  heading: 'What happens next',
  ordered: true,
  items: [
    'Give your date, city and phone number. Sending a request is free.',
    'The vendor accepts or declines. If one declines, you can book another vendor.',
    'Track every booking in My bookings until the day.',
  ],
};

async function productPage(id, origin) {
  const servicePath = `/services/${id}`;
  const imagesPath = `${servicePath}/images`;
  const relatedPath = `${servicePath}/related`;
  const [service, images, related, categories] = await Promise.all([
    read(servicePath),
    optional(read(imagesPath)),
    optional(read(relatedPath)),
    optional(read(CATEGORIES_PATH)),
  ]);
  const path = `/product/${id}`;
  const category = categories?.items.find(
    item => item.id === service.category_id,
  );
  const trail = [
    HOME,
    SHOP,
    ...(category
      ? [{ name: category.name, path: `/category/${category.slug}` }]
      : []),
  ];
  const photos = (images ?? []).map(image => image.image_url);
  const listed = (heading, items) => ({
    heading,
    links: (items ?? []).map(item => serviceLink(item.service)),
  });

  return {
    path,
    title: category ? `${service.title}: ${category.name}` : service.title,
    description: service.description || service.title,
    image: photos[0],
    schema: [
      offerSchema(origin, {
        name: service.title,
        description: service.description,
        images: photos,
        price: priceOf(service),
        category: category?.name,
        path,
      }),
      breadcrumbSchema(origin, [...trail, { name: service.title, path }]),
    ],
    content: pageContent({
      trail,
      heading: service.title,
      price: formatPrice(priceOf(service)),
      intro: service.description,
      image: photos[0],
      sections: [
        NEXT_STEPS,
        listed('Similar services', related?.similar),
        listed('Goes well with this', related?.goes_well),
      ].filter(item => item.items || item.links.length > 0),
    }),
    data: answers([
      [servicePath, service],
      [imagesPath, images],
      [relatedPath, related],
      [CATEGORIES_PATH, categories],
    ]),
  };
}

async function categoryPage(slug, origin) {
  const guide = guides[slug];
  const categories = await read(CATEGORIES_PATH);
  const category = categories.items.find(
    item => item.slug === slug && item.is_active !== false,
  );
  if (!category) throw new ApiError(404, `/category/${slug}`);

  const servicesPath = `/services?category_id=${category.id}&page=1&page_size=100`;
  const services = await read(servicesPath);
  const path = `/category/${slug}`;
  const others = categories.items
    .filter(item => item.id !== category.id && item.is_active !== false)
    .map(item => ({ name: item.name, path: `/category/${item.slug}` }));
  const name = category.name.toLowerCase();

  return {
    path,
    title: guide?.title ?? `${category.name} services`,
    description:
      guide?.description ??
      `Compare ${name} services with prices, photos and what is included, then request your date.`,
    schema: [
      breadcrumbSchema(origin, [HOME, SHOP, { name: category.name, path }]),
      ...(services.items.length > 0
        ? [listSchema(origin, services.items.map(serviceLink))]
        : []),
      ...(guide ? [faqSchema(guide.faqs)] : []),
    ],
    content: pageContent({
      trail: [HOME, SHOP],
      heading: category.name,
      intro: guide?.intro,
      sections: [
        ...(services.items.length > 0
          ? [
              {
                heading: 'Services and prices',
                links: services.items.map(serviceLink),
              },
            ]
          : []),
        ...(guide ? guideSections(guide) : []),
        { heading: 'Explore more for your event', links: others },
      ],
    }),
    data: answers([
      [CATEGORIES_PATH, categories],
      [servicesPath, services],
    ]),
  };
}

async function packagePage(id, origin) {
  const packagePath = `/packages/${id}`;
  const item = await read(packagePath);
  const path = `/packages/${id}`;
  const trail = [HOME, { name: 'Packages', path: '/packages' }];
  const image = item.image_url || undefined;

  return {
    path,
    title: item.name,
    description: item.description || item.name,
    image,
    schema: [
      offerSchema(origin, {
        name: item.name,
        description: item.description,
        images: image ? [image] : [],
        price: priceOf(item),
        path,
      }),
      breadcrumbSchema(origin, [...trail, { name: item.name, path }]),
    ],
    content: pageContent({
      trail,
      heading: item.name,
      price: formatPrice(priceOf(item)),
      intro: item.description,
      image,
      sections: [
        { heading: 'What is included', items: item.service_titles ?? [] },
        NEXT_STEPS,
      ],
    }),
    data: { [packagePath]: item },
  };
}

const KINDS = {
  product: { shell: '/app-product.html', load: productPage },
  category: { shell: '/app-category.html', load: categoryPage },
  package: { shell: '/app-package.html', load: packagePage },
};

async function readShell(path, request) {
  const { origin } = new URL(request.url);
  // Preview deployments sit behind a login; the visitor's own cookie opens them.
  const cookie = request.headers.get('cookie');
  const response = await fetch(origin + path, {
    headers: cookie ? { cookie } : {},
    signal: AbortSignal.timeout(SHELL_TIMEOUT_MS),
  });
  const html = await response.text();
  if (!response.ok || !html.includes('<!--seo-->')) {
    throw new Error(`The app page ${path} answered ${response.status}`);
  }
  return html;
}

const respond = (html, status, cacheControl) =>
  new Response(html, {
    status,
    headers: {
      'Content-Type': 'text/html; charset=utf-8',
      'Cache-Control': cacheControl,
    },
  });

/**
 * One service, category or package as a complete page, for people, search engines, AI
 * assistants and link previews alike.
 */
export async function GET(request) {
  const url = new URL(request.url);
  const kind = KINDS[url.searchParams.get('kind')];
  const id = url.searchParams.get('id');
  if (!kind || !id) return new Response('Not found', { status: 404 });

  const [shell, page] = await Promise.allSettled([
    readShell(kind.shell, request),
    kind.load(encodeURIComponent(id), url.origin),
  ]);
  if (shell.status === 'rejected') {
    console.error(shell.reason);
    return respond(
      `<!DOCTYPE html><title>EventOK</title><p>This page did not load. <a href="${escapeMarkup(
        url.origin,
      )}">Open EventOK</a></p>`,
      503,
      'no-store',
    );
  }

  if (page.status === 'rejected') {
    const isMissing = [404, 422].includes(page.reason.status);
    if (!isMissing) console.error(page.reason);
    // The app explains a missing page itself, and retries when the API was only slow.
    return respond(shell.value, isMissing ? 404 : 200, 'no-store');
  }

  const { data, ...rest } = page.value;
  const isSmall = JSON.stringify(data).length <= MAX_DATA_LENGTH;
  return respond(
    renderPage(shell.value, {
      ...rest,
      origin: url.origin,
      data: isSmall ? data : undefined,
    }),
    200,
    'public, max-age=0, s-maxage=60, stale-while-revalidate=600',
  );
}
