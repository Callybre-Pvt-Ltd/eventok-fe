import { escapeMarkup, fetchFromApi } from './_catalog.js';

const DESCRIPTION_LENGTH = 160;
const firstImage = serviceId =>
  fetchFromApi(`/services/${serviceId}/images`)
    .then(images => images[0]?.image_url)
    .catch(() => undefined);

const SOURCES = {
  product: {
    pagePath: id => `/product/${id}`,
    load: async id => {
      const [service, image] = await Promise.all([
        fetchFromApi(`/services/${id}`),
        firstImage(id),
      ]);
      return {
        title: service.title,
        description: service.description,
        image,
      };
    },
  },
  package: {
    pagePath: id => `/packages/${id}`,
    load: async id => {
      const item = await fetchFromApi(`/packages/${id}`);
      return {
        title: item.name,
        description: item.description,
        image: item.service_ids[0] && (await firstImage(item.service_ids[0])),
      };
    },
  },
};

const FALLBACK = {
  title: 'Event services and packages',
  description:
    'Book decorators, photographers, caterers and complete event packages in one place.',
};

/** Serves chat and social apps, which read a shared link without running the web app. */
export async function GET(request) {
  const url = new URL(request.url);
  const source = SOURCES[url.searchParams.get('kind')];
  const id = encodeURIComponent(url.searchParams.get('id') ?? '');
  if (!source || !id) return new Response('Not found', { status: 404 });

  const page = await source.load(id).catch(() => FALLBACK);
  const title = escapeMarkup(page.title);
  const description = escapeMarkup(
    (page.description || FALLBACK.description).slice(0, DESCRIPTION_LENGTH),
  );
  const image = escapeMarkup(page.image || `${url.origin}/og-image.webp`);
  const link = escapeMarkup(url.origin + source.pagePath(id));

  return new Response(
    `<!DOCTYPE html>
<html lang="en">
  <head>
    <meta charset="UTF-8" />
    <title>${title} | EventOK</title>
    <meta name="description" content="${description}" />
    <link rel="canonical" href="${link}" />
    <meta property="og:type" content="website" />
    <meta property="og:site_name" content="EventOK" />
    <meta property="og:title" content="${title}" />
    <meta property="og:description" content="${description}" />
    <meta property="og:url" content="${link}" />
    <meta property="og:image" content="${image}" />
    <meta name="twitter:card" content="summary_large_image" />
  </head>
  <body>
    <h1>${title}</h1>
    <p>${description}</p>
    <a href="${link}">EventOK</a>
  </body>
</html>
`,
    {
      headers: {
        'Content-Type': 'text/html; charset=utf-8',
        'Cache-Control': 'no-store',
      },
    },
  );
}
