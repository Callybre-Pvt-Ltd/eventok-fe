import { guides, organisers } from '../shared/guides.js';
import { summarize } from '../shared/schema.js';
import { fetchAll, formatPrice, priceOf } from './_catalog.js';

const MAX_SERVICES = 200;
const NOTE_LENGTH = 140;

const settledOr = (result, fallback) =>
  result.status === 'fulfilled' ? result.value : fallback;

/** Vendor text on one line, without characters that would break the Markdown around it. */
const plain = text => summarize(text, NOTE_LENGTH).replace(/[[\]<>]/g, '');

/** A plain-text map of the site for AI assistants. See https://llmstxt.org */
export async function GET(request) {
  const { origin } = new URL(request.url);
  const link = (name, path, note) =>
    `- [${plain(name)}](${origin}${path})${note ? `: ${plain(note)}` : ''}`;
  const results = await Promise.allSettled([
    fetchAll('/categories'),
    fetchAll('/services'),
    fetchAll('/packages'),
  ]);
  const [categories, services, packages] = results.map(result =>
    settledOr(result, []),
  );
  const isComplete = results.every(result => result.status === 'fulfilled');
  const priced = item =>
    `${formatPrice(priceOf(item))}. ${item.description ?? ''}`;

  const lines = [
    '# EventOK',
    '',
    '> EventOK is an online marketplace in India to find, compare and book event services: decorators, caterers, photographers, DJs, venues and complete event packages for weddings, birthdays, naming ceremonies, anniversaries and office events.',
    '',
    '- Prices are in Indian rupees and shown before booking.',
    '- Anyone can browse without an account. Sending a booking request needs a login and is free.',
    '- The vendor accepts or declines the date. Nothing is charged when a request is sent.',
    '- EventOK reviews the documents of each vendor before its services appear.',
    '',
    '## Main pages',
    link(
      organisers.title,
      '/event-organisers-in-india',
      organisers.description,
    ),
    link('All event services', '/shop', 'Search and filter every service'),
    link(
      'Plan my event',
      '/one-click-booking',
      'Book many services with one request',
    ),
    link('Event packages', '/packages', 'Several services at one price'),
    link('Become a vendor', '/become-a-vendor', 'List an event business'),
    link('Questions and answers', '/faq'),
    link('About EventOK', '/about'),
    link('Contact', '/contact'),
    '',
    '## Categories',
    ...categories
      .filter(category => category.is_active)
      .map(category =>
        link(
          category.name,
          `/category/${encodeURIComponent(category.slug)}`,
          guides[category.slug]?.description,
        ),
      ),
    ...(services.length > 0
      ? [
          '',
          '## Services',
          ...services
            .slice(0, MAX_SERVICES)
            .map(item => link(item.title, `/product/${item.id}`, priced(item))),
        ]
      : []),
    ...(packages.length > 0
      ? [
          '',
          '## Packages',
          ...packages.map(item =>
            link(item.name, `/packages/${item.id}`, priced(item)),
          ),
        ]
      : []),
    '',
    '## Common questions',
    ...organisers.faqs.flatMap(({ question, answer }) => [
      '',
      `### ${question}`,
      answer,
    ]),
    '',
  ];

  return new Response(lines.join('\n'), {
    headers: {
      'Content-Type': 'text/plain; charset=utf-8',
      'Cache-Control': isComplete
        ? 'public, s-maxage=3600, stale-while-revalidate=86400'
        : 'no-store',
    },
  });
}
