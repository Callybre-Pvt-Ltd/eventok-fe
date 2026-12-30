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

test('computeNextAutoScrollStep pans overflowing horizontal strips cleanly and wires into nav, chips, and rail tabs', () => {
  const { computeNextAutoScrollStep } = loadTsModule(
    'src/hooks/use-auto-scroll/helper.ts',
    {
      react: { useEffect: () => undefined, useRef: () => ({ current: null }) },
    },
  );

  // Does nothing when all items fit inside the container
  assert.deepEqual(
    computeNextAutoScrollStep({
      position: 0,
      maxScroll: 0,
      direction: 1,
      deltaMs: 16,
      pauseUntil: 0,
      now: 1000,
    }),
    { position: 0, direction: 1, pauseUntil: 0, moved: false },
  );

  // Advances right smoothly when overflowing
  const step1 = computeNextAutoScrollStep({
    position: 0,
    maxScroll: 200,
    direction: 1,
    deltaMs: 50,
    pauseUntil: 0,
    now: 1000,
    speedPxPerSec: 40,
  });
  assert.equal(step1.position, 2);
  assert.equal(step1.direction, 1);
  assert.equal(step1.moved, true);

  // Hits maxScroll, reverses direction, and sets an edge dwell
  const hitEnd = computeNextAutoScrollStep({
    position: 199,
    maxScroll: 200,
    direction: 1,
    deltaMs: 50,
    pauseUntil: 0,
    now: 2000,
    speedPxPerSec: 40,
    edgePauseMs: 900,
  });
  assert.deepEqual(hitEnd, {
    position: 200,
    direction: -1,
    pauseUntil: 2900,
    moved: true,
  });

  // Waits during edge dwell, then scrolls back left toward 0
  const dwelling = computeNextAutoScrollStep({
    position: hitEnd.position,
    maxScroll: 200,
    direction: hitEnd.direction,
    deltaMs: 50,
    pauseUntil: hitEnd.pauseUntil,
    now: 2500,
    speedPxPerSec: 40,
  });
  assert.equal(dwelling.moved, false);
  assert.equal(dwelling.position, 200);

  const returning = computeNextAutoScrollStep({
    position: 200,
    maxScroll: 200,
    direction: -1,
    deltaMs: 50,
    pauseUntil: 2900,
    now: 2950,
    speedPxPerSec: 40,
  });
  assert.equal(returning.position, 198);
  assert.equal(returning.direction, -1);
  assert.equal(returning.moved, true);

  const read = p => fs.readFileSync(path.join(ROOT, p), 'utf8');
  assert.match(
    read('src/components/storefront/category-nav/index.tsx'),
    /<NavScroller\s+ref=\{navRef\}>/,
  );
  assert.match(
    read('src/components/global/chip-group/index.tsx'),
    /<ChipRow\s+ref=\{rowRef\}/,
  );
  assert.match(
    read('src/components/global/chip-group/helper.ts'),
    /useAutoScroll<HTMLDivElement>\(!wrap && autoScroll\)/,
  );
  assert.match(
    read('src/components/storefront/service-rail/index.tsx'),
    /<TabRow\s+ref=\{rail\.tabRef}/,
  );

  const headerSearchStyled = read(
    'src/components/storefront/header-search/styled.ts',
  );
  assert.match(headerSearchStyled, /&::placeholder\s*\{[\s\S]*fontSizes\.xs/);
});
