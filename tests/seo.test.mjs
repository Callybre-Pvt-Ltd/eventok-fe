import assert from 'node:assert/strict';
import { afterEach, beforeEach, test } from 'node:test';
import { readFile } from 'node:fs/promises';
import { GET as llms } from '../api/llms.js';
import { GET as page } from '../api/page.js';
import { GET as robots } from '../api/robots.js';
import { GET as sitemap } from '../api/sitemap.js';
import { guides } from '../shared/guides.js';
import { renderPage } from '../shared/page-html.js';

const originalFetch = globalThis.fetch;
const reply = data => Response.json({ success: true, data });

beforeEach(() => {
  process.env.VITE_API_BASE_URL = 'https://api.test/api/v1';
});

afterEach(() => {
  globalThis.fetch = originalFetch;
});

test('robots points at the sitemap and leaves vendor sign-up open', async () => {
  const body = await robots(new Request('https://site.test/robots.txt')).text();
  assert.match(body, /Sitemap: https:\/\/site\.test\/sitemap\.xml/);
  assert.match(body, /Disallow: \/admin/);
  assert.doesNotMatch(body, /become-a-vendor/);
});

test('sitemap lists every page of services and skips empty categories', async () => {
  globalThis.fetch = async url => {
    const { pathname, searchParams } = new URL(url);
    if (pathname.endsWith('/categories')) {
      return reply({
        items: [
          { slug: 'tents', is_active: true, service_count: 2 },
          { slug: 'empty', is_active: true, service_count: 0 },
        ],
        pages: 1,
      });
    }
    if (pathname.endsWith('/services')) {
      return reply({
        items: [{ id: `s${searchParams.get('page')}` }],
        pages: 2,
      });
    }
    return reply({ items: [{ id: 'p1' }], pages: 1 });
  };
  const response = await sitemap(new Request('https://site.test/sitemap.xml'));
  const body = await response.text();
  for (const path of ['/', '/category/tents', '/product/s1', '/product/s2']) {
    assert.ok(body.includes(`<loc>https://site.test${path}</loc>`), path);
  }
  assert.ok(body.includes('/packages/p1'));
  assert.ok(!body.includes('/category/empty'));
  assert.match(response.headers.get('cache-control'), /s-maxage/);
});

test('sitemap still answers, uncached, when the API is down', async () => {
  globalThis.fetch = async () => new Response('', { status: 503 });
  const response = await sitemap(new Request('https://site.test/sitemap.xml'));
  assert.equal(response.status, 200);
  assert.equal(response.headers.get('cache-control'), 'no-store');
  assert.ok((await response.text()).includes('https://site.test/shop'));
});

const SHELL =
  '<head><!--seo--><title>App</title><!--/seo--></head><body><div id="root"><!--page--><!--/page--></div></body>';

/** Answers the app shell and the API paths given; everything else fails. */
const serve = (answers, shell = SHELL) => {
  globalThis.fetch = async url => {
    const { origin, pathname, search } = new URL(url);
    if (origin === 'https://site.test') return new Response(shell);
    const path = pathname.replace('/api/v1', '') + search;
    return path in answers
      ? reply(answers[path])
      : new Response('', { status: answers.failWith ?? 404 });
  };
};

const open = (kind, id) =>
  page(new Request(`https://site.test/api/page?kind=${kind}&id=${id}`));

const CATEGORIES = '/categories?page=1&page_size=100';
const wedding = {
  id: 'c1',
  slug: 'wedding-decorations',
  name: 'Wedding Decorations',
  is_active: true,
};
const stage = {
  id: 'abc',
  category_id: 'c1',
  title: 'Stage <script>',
  description: 'Gold "arch" for $& and $1',
  customer_price: '51500.00',
};

test('a service page carries its text, price, tags and data, all escaped', async () => {
  serve({
    '/services/abc': stage,
    '/services/abc/images': [{ image_url: 'https://img.test/a.jpg' }],
    '/services/abc/related': {
      similar: [{ service: { ...stage, id: 'def', title: 'Mandap' } }],
      goes_well: [],
    },
    [CATEGORIES]: { items: [wedding] },
  });
  const response = await open('product', 'abc');
  const body = await response.text();
  assert.equal(response.status, 200);
  assert.match(response.headers.get('cache-control'), /s-maxage/);
  assert.ok(body.includes('Stage &lt;script&gt;'));
  assert.ok(!body.includes('Stage <script>'));
  assert.ok(body.includes('Gold &quot;arch&quot; for $&amp; and $1'));
  assert.ok(
    body.includes('property="og:image" content="https://img.test/a.jpg"'),
  );
  assert.ok(
    body.includes('rel="canonical" href="https://site.test/product/abc"'),
  );
  assert.ok(body.includes('₹51,500'));
  assert.ok(body.includes('href="/product/def"'));
  assert.ok(body.includes('href="/category/wedding-decorations"'));
  assert.ok(!body.includes('<title>App</title>'));

  const data = body.match(/<script id="page-data"[^>]*>(.*?)<\/script>/s)[1];
  assert.equal(JSON.parse(data)['/services/abc'].title, stage.title);
  const schema = body.match(
    /<script id="page-schema"[^>]*>(.*?)<\/script>/s,
  )[1];
  const [product] = JSON.parse(schema)['@graph'];
  assert.equal(product.offers.price, 51500);
  assert.equal(product.offers.priceCurrency, 'INR');
});

test('a service page works without photos, suggestions or categories', async () => {
  serve({ '/services/abc': stage });
  const response = await open('product', 'abc');
  assert.equal(response.status, 200);
  assert.ok((await response.text()).includes('₹51,500'));
});

test('a category page shows its services and its advice', async () => {
  serve({
    [CATEGORIES]: { items: [wedding] },
    '/services?category_id=c1&page=1&page_size=100': { items: [stage] },
  });
  const body = await (await open('category', 'wedding-decorations')).text();
  assert.ok(body.includes('href="/product/abc"'));
  assert.ok(body.includes(guides['wedding-decorations'].checks[2]));
  assert.ok(body.includes('"FAQPage"'));
});

test('a missing page answers 404 and is not kept', async () => {
  serve({ [CATEGORIES]: { items: [wedding] } });
  for (const response of [
    await open('product', 'gone'),
    await open('category', 'gone'),
  ]) {
    assert.equal(response.status, 404);
    assert.equal(response.headers.get('cache-control'), 'no-store');
  }
});

test('when the API is down the app still opens, and nothing is kept', async () => {
  serve({ failWith: 503 });
  const response = await open('product', 'abc');
  assert.equal(response.status, 200);
  assert.equal(response.headers.get('cache-control'), 'no-store');
  assert.ok((await response.text()).includes('<!--page--><!--/page-->'));
});

test('an empty app page can be filled in again later', () => {
  const page = title => ({ origin: 'https://site.test', path: '/x', title });
  const body = renderPage(renderPage(SHELL, page('First')), {
    ...page('Second'),
    content: '<h1>Hello</h1>',
  });
  assert.ok(body.includes('<title>Second | EventOK</title>'));
  assert.ok(!body.includes('First'));
  assert.ok(body.includes('<!--page--><h1>Hello</h1><!--/page-->'));
});

test('the page data cannot close its own script element', () => {
  const body = renderPage(SHELL, {
    origin: 'https://site.test',
    path: '/x',
    title: 'X',
    data: { a: '</script><script>alert(1)</script>' },
  });
  assert.ok(!body.includes('</script><script>alert'));
});

test('llms.txt lists categories and services with prices', async () => {
  serve({
    [CATEGORIES]: { items: [wedding], pages: 1 },
    '/services?page=1&page_size=100': { items: [stage], pages: 1 },
    '/packages?page=1&page_size=100': { items: [], pages: 0 },
  });
  const response = await llms(new Request('https://site.test/llms.txt'));
  const body = await response.text();
  assert.match(response.headers.get('cache-control'), /s-maxage/);
  assert.ok(body.startsWith('# EventOK'));
  assert.ok(body.includes('https://site.test/category/wedding-decorations'));
  assert.ok(body.includes('₹51,500'));
});

test('robots welcomes AI assistants but keeps private pages closed to them', async () => {
  const body = await robots(new Request('https://site.test/robots.txt')).text();
  const group = body.slice(body.indexOf('User-agent: GPTBot'));
  assert.match(group, /User-agent: ClaudeBot/);
  assert.match(group, /Allow: \//);
  assert.match(group, /Disallow: \/customer/);
});

test('every fixed page in the sitemap has its own file on the server', async () => {
  globalThis.fetch = async () => new Response('', { status: 503 });
  const response = await sitemap(new Request('https://site.test/sitemap.xml'));
  const { rewrites } = JSON.parse(
    await readFile(new URL('../vercel.json', import.meta.url)),
  );
  const paths = [...(await response.text()).matchAll(/<loc>(.*?)<\/loc>/g)]
    .map(([, url]) => new URL(url).pathname)
    .filter(path => path !== '/');
  for (const path of paths) {
    assert.ok(
      rewrites.some(
        rule => rule.source === path && rule.destination === `${path}.html`,
      ),
      path,
    );
  }
});
