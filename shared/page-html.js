import { localPhotoSet, MAIN_PHOTO_SIZES } from './photos.js';
import { SITE_NAME, summarize } from './schema.js';

const DEFAULT_IMAGE = '/og-image.webp';
const HEAD_REGION = /<!--seo-->[\s\S]*<!--\/seo-->/;
const CONTENT_REGION = /<!--page-->[\s\S]*<!--\/page-->/;

const ENTITIES = {
  '&': '&amp;',
  '<': '&lt;',
  '>': '&gt;',
  '"': '&quot;',
  "'": '&#39;',
};

export const escapeMarkup = value =>
  String(value ?? '').replace(/[&<>"']/g, character => ENTITIES[character]);

/** JSON inside a script element: a `<` in someone's text must not close the element. */
const scriptJson = value => JSON.stringify(value).replace(/</g, '\\u003c');

export const pageTitle = title =>
  title.includes(SITE_NAME) ? title : `${title} | ${SITE_NAME}`;

const headTags = page => {
  const title = escapeMarkup(pageTitle(page.title));
  const description = escapeMarkup(summarize(page.description));
  const url = escapeMarkup(new URL(page.path, page.origin).href);
  const image = escapeMarkup(
    new URL(page.image || DEFAULT_IMAGE, page.origin).href,
  );
  return [
    `<title>${title}</title>`,
    `<meta name="description" content="${description}" />`,
    `<meta name="robots" content="${
      page.isHidden
        ? 'noindex, nofollow'
        : 'index, follow, max-image-preview:large'
    }" />`,
    !page.isHidden && `<link rel="canonical" href="${url}" />`,
    '<meta property="og:type" content="website" />',
    `<meta property="og:site_name" content="${SITE_NAME}" />`,
    '<meta property="og:locale" content="en_IN" />',
    `<meta property="og:title" content="${title}" />`,
    `<meta property="og:description" content="${description}" />`,
    `<meta property="og:url" content="${url}" />`,
    `<meta property="og:image" content="${image}" />`,
    '<meta name="twitter:card" content="summary_large_image" />',
    page.schema?.length &&
      `<script id="page-schema" type="application/ld+json">${scriptJson({
        '@context': 'https://schema.org',
        '@graph': page.schema,
      })}</script>`,
  ]
    .filter(Boolean)
    .join('\n    ');
};

/**
 * Fills the built page with one page's title, sharing tags and readable content. The web app
 * replaces the content of #root when it starts.
 */
export function renderPage(shell, page) {
  const data = page.data
    ? `<script id="page-data" type="application/json">${scriptJson(
        page.data,
      )}</script></body>`
    : '</body>';
  // Functions as replacements, so a "$&" in someone's text stays plain text.
  return (
    shell
      // The marks stay, because a page without content is itself a shell to fill later.
      .replace(HEAD_REGION, () => `<!--seo-->${headTags(page)}<!--/seo-->`)
      .replace(
        CONTENT_REGION,
        () => `<!--page-->${page.content ?? loadingContent()}<!--/page-->`,
      )
      .replace('</body>', () => data)
  );
}

const link = ({ name, path }) =>
  `<a href="${escapeMarkup(path)}">${escapeMarkup(name)}</a>`;

const NAVIGATION = [
  { name: 'All Services', path: '/shop' },
  { name: 'Plan My Event', path: '/one-click-booking' },
  { name: 'Packages', path: '/packages' },
  { name: 'Become a Vendor', path: '/become-a-vendor' },
  { name: 'Event organisers in India', path: '/event-organisers-in-india' },
  { name: 'About', path: '/about' },
  { name: 'Questions', path: '/faq' },
  { name: 'Contact', path: '/contact' },
];
const MENU_LENGTH = 4;

const header = `<header><a class="brand" href="/"><img src="/favicon.svg" alt="" width="28" height="28" />Event<b>OK</b></a><nav class="menu">${NAVIGATION.slice(
  0,
  MENU_LENGTH,
)
  .map(link)
  .join('')}</nav></header>`;
const footer = `<footer>${NAVIGATION.map(link).join('')}</footer>`;

/** For pages without text of their own: the site is recognisable while the app loads. */
const loadingContent = () =>
  `<div class="first-view">${header}<main></main></div>`;

const section = ({ heading, text, items, ordered, links, faqs }) => {
  const list = ordered ? 'ol' : 'ul';
  return [
    '<section>',
    heading && `<h2>${escapeMarkup(heading)}</h2>`,
    text && `<p>${escapeMarkup(text)}</p>`,
    items?.length &&
      `<${list}>${items
        .map(item => `<li>${escapeMarkup(item)}</li>`)
        .join('')}</${list}>`,
    links?.length &&
      `<ul class="links">${links
        .map(
          ({ name, path, note }) =>
            `<li>${link({
              name: note ? `${name} · ${note}` : name,
              path,
            })}</li>`,
        )
        .join('')}</ul>`,
    ...(faqs ?? []).map(
      ({ question, answer }) =>
        `<h3>${escapeMarkup(question)}</h3><p>${escapeMarkup(answer)}</p>`,
    ),
    '</section>',
  ]
    .filter(Boolean)
    .join('');
};

/** The text over a wide photo, as the app opens on the home page. */
const hero = ({ heading, intro, photo }) =>
  `<div class="hero"><img src="${photo}" srcset="${localPhotoSet(
    photo,
  )}" sizes="${MAIN_PHOTO_SIZES}" alt="" fetchpriority="high" /><div><h1>${escapeMarkup(
    heading,
  )}</h1><p>${escapeMarkup(
    intro,
  )}</p><a class="button" href="/shop">Browse all services</a></div></div>`;

/** Readable HTML for one page: the same facts the web app shows, without its controls. */
export function pageContent(page) {
  const { trail, heading, intro, image, price, sections } = page;
  return [
    '<div class="first-view">',
    header,
    '<main>',
    ...(page.photo
      ? [hero(page)]
      : [
          trail?.length &&
            `<nav class="trail">${trail.map(link).join(' › ')}</nav>`,
          `<h1>${escapeMarkup(heading)}</h1>`,
          price && `<p class="price">${escapeMarkup(price)}</p>`,
          image &&
            `<img class="photo" src="${escapeMarkup(
              image,
            )}" alt="${escapeMarkup(heading)}" />`,
          intro && `<p>${escapeMarkup(intro)}</p>`,
        ]),
    ...(sections ?? []).map(section),
    '</main>',
    footer,
    '</div>',
  ]
    .filter(Boolean)
    .join('');
}

/** The advice for a category, or for organisers, as page sections. */
export const guideSections = guide => [
  { heading: 'Before you book', items: guide.checks },
  { heading: 'Common questions', faqs: guide.faqs },
];
