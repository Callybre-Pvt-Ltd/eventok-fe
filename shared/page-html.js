import { SITE_NAME, summarize } from './schema.js';

const DEFAULT_IMAGE = '/og-image.webp';
const HEAD_REGION = /<!--seo-->[\s\S]*<!--\/seo-->/;
const ROOT = '<div id="root"></div>';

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
      )}</script>`
    : '';
  // Functions as replacements, so a "$&" in someone's text stays plain text.
  return (
    shell
      // The marks stay, because a page without content is itself a shell to fill later.
      .replace(HEAD_REGION, () => `<!--seo-->${headTags(page)}<!--/seo-->`)
      .replace(ROOT, () => `<div id="root">${page.content ?? ''}</div>${data}`)
  );
}

const link = ({ name, path }) =>
  `<a href="${escapeMarkup(path)}">${escapeMarkup(name)}</a>`;

const NAVIGATION = [
  { name: 'All services', path: '/shop' },
  { name: 'Packages', path: '/packages' },
  { name: 'Plan my event', path: '/one-click-booking' },
  { name: 'Event organisers in India', path: '/event-organisers-in-india' },
  { name: 'Become a vendor', path: '/become-a-vendor' },
  { name: 'About', path: '/about' },
  { name: 'Questions', path: '/faq' },
  { name: 'Contact', path: '/contact' },
];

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
      `<ul>${links
        .map(
          item =>
            `<li>${link(item)}${
              item.note ? ` ${escapeMarkup(item.note)}` : ''
            }</li>`,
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

/** Readable HTML for one page: the same facts the web app shows, without its controls. */
export function pageContent({ trail, heading, intro, image, price, sections }) {
  return [
    '<div class="first-view">',
    `<header><a href="/">${SITE_NAME}</a></header>`,
    '<main>',
    trail?.length && `<nav>${trail.map(link).join(' / ')}</nav>`,
    `<h1>${escapeMarkup(heading)}</h1>`,
    price && `<p><strong>${escapeMarkup(price)}</strong></p>`,
    intro && `<p>${escapeMarkup(intro)}</p>`,
    image &&
      `<img src="${escapeMarkup(image)}" alt="${escapeMarkup(heading)}" />`,
    ...(sections ?? []).map(section),
    '</main>',
    `<footer><nav>${NAVIGATION.map(link).join(' ')}</nav></footer>`,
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
