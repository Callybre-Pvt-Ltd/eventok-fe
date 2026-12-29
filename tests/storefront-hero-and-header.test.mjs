import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import ts from 'typescript';

const ROOT = path.resolve(import.meta.dirname, '..');

function loadTsModule(relPath, mocks = {}) {
  const fullPath = path.join(ROOT, relPath);
  const src = fs.readFileSync(fullPath, 'utf8');
  const transpiled = ts.transpileModule(src, {
    compilerOptions: {
      module: ts.ModuleKind.CommonJS,
      target: ts.ScriptTarget.ES2020,
    },
  }).outputText;
  const mod = { exports: {} };
  const req = id => {
    if (Object.prototype.hasOwnProperty.call(mocks, id)) {
      return mocks[id];
    }
    throw new Error(`Unexpected import ${id} in ${relPath}`);
  };
  const fn = new Function('exports', 'module', 'require', transpiled);
  fn(mod.exports, mod, req);
  return mod.exports;
}

test('storefront header shows icon for become a vendor, home intro removes written categories, and category tiles auto-move', () => {
  const read = p => fs.readFileSync(path.join(ROOT, p), 'utf8');

  const storeHeader = read('src/components/storefront/store-header/index.tsx');
  assert.match(storeHeader, /<VendorButton[\s\S]*?>\s*<Store\s+size=\{19\}/);
  assert.match(storeHeader, /aria-label=\{t\('storefront\.becomeVendor'\)\}/);
  assert.equal(
    />\s*\{t\('storefront\.becomeVendor'\)\}\s*</.test(storeHeader),
    false,
  );

  const homeIntro = read('src/components/storefront/home-intro/index.tsx');
  assert.equal(homeIntro.includes('CategoryLink'), false);
  assert.equal(homeIntro.includes('DirectoryPanel'), false);
  assert.equal(homeIntro.includes('/category/'), false);

  const homePage = read('src/pages/home/index.tsx');
  assert.match(homePage, /<CategoryTiles\s+autoMove\s*\/>/);

  const categoryTiles = read(
    'src/components/storefront/category-tiles/index.tsx',
  );
  assert.match(categoryTiles, /MarqueeViewport/);
  assert.match(categoryTiles, /MarqueeTrack/);
  assert.match(categoryTiles, /PauseButton/);
});

test('catalogService.getHeroSlides combines manual backend banners with default auto slides and falls back cleanly', async () => {
  const mockPhotography = {
    hero: {
      wedding: '/images/events/w.webp',
      weddingLight: '/images/events/wl.webp',
      weddingDark: '/images/events/wd.webp',
      birthday: '/images/events/b.webp',
      birthdayLight: '/images/events/bl.webp',
      birthdayDark: '/images/events/bd.webp',
      corporate: '/images/events/c.webp',
      corporateLight: '/images/events/cl.webp',
      corporateDark: '/images/events/cd.webp',
    },
  };

  const makeCatalog = apiRequestImpl =>
    loadTsModule('src/services/catalogService.ts', {
      '@/api/client': { apiRequest: apiRequestImpl },
      '@/constants/catalog': {
        CATALOG_MAX_PRICE: 150000,
        DEFAULT_CATEGORY_TILES: [],
      },
      '@/design-system/tokens/photography': { photography: mockPhotography },
      '@/services/marketplaceService': { marketplaceService: {} },
      '@/utils/fetch-all-pages': { fetchAllPages: async () => [] },
    }).catalogService;

  const combinedSvc = makeCatalog(async pathName => {
    assert.equal(pathName, '/hero-slides');
    return [
      {
        id: '111',
        eyebrow: 'Diwali Gala',
        title_lead: 'Custom',
        title_accent: 'Decor',
        title_trail: '',
        subtitle: 'Added from admin portal',
        cta_href: '/shop?event=wedding',
        object_position: 'center 30%',
        image_url: 'https://cdn.test/custom.webp',
      },
    ];
  });

  const combined = await combinedSvc.getHeroSlides();
  assert.equal(combined.error, null);
  assert.equal(combined.data.length, 4);
  assert.equal(combined.data[0].id, 'custom-111');
  assert.equal(combined.data[0].image, 'https://cdn.test/custom.webp');
  assert.equal(combined.data[1].id, 'hero-1');

  const fallbackSvc = makeCatalog(async () => {
    throw new Error('Not Found');
  });
  const fallback = await fallbackSvc.getHeroSlides();
  assert.equal(fallback.error, null);
  assert.equal(fallback.data.length, 3);
  assert.equal(fallback.data[0].id, 'hero-1');
});
