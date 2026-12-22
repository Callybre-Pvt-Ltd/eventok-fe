import assert from 'node:assert/strict';
import { afterEach, beforeEach, test } from 'node:test';
import { GET as linkPreview } from '../api/link-preview.js';
import { GET as robots } from '../api/robots.js';
import { GET as sitemap } from '../api/sitemap.js';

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

test('link previews show the service and escape its text', async () => {
  globalThis.fetch = async url =>
    url.endsWith('/images')
      ? reply([{ image_url: 'https://img.test/a.jpg' }])
      : reply({ title: 'Stage <script>', description: 'Gold "arch"' });
  const response = await linkPreview(
    new Request('https://site.test/api/link-preview?kind=product&id=abc'),
  );
  const body = await response.text();
  assert.ok(body.includes('Stage &lt;script&gt;'));
  assert.ok(body.includes('Gold &quot;arch&quot;'));
  assert.ok(body.includes('content="https://img.test/a.jpg"'));
  assert.ok(body.includes('https://site.test/product/abc'));
});
