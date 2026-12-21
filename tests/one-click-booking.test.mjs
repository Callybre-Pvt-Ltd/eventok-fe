import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import ts from 'typescript';

const ROOT = path.resolve(import.meta.dirname, '..');

function loadTsModule(relPath) {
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
    throw new Error(`Unexpected import ${id} in ${relPath}`);
  };
  const fn = new Function('exports', 'module', 'require', transpiled);
  fn(mod.exports, mod, req);
  return mod.exports;
}

const {
  matchesCustomizeTrack,
  resolveServiceTrackId,
  WEDDING_CUSTOMIZE_TRACKS,
} = loadTsModule('src/pages/one-click-booking/constants.ts');

const { saveOneClickDraft, readOneClickDraft, clearOneClickDraft } =
  loadTsModule('src/utils/storefront/checkout-draft.ts');

function makeService(categorySlug, title, description = '') {
  return {
    id: `svc-${categorySlug}`,
    slug: categorySlug,
    title,
    categorySlug,
    eventType: 'wedding',
    description,
    price: 25000,
    originalPrice: 25000,
    bookingAmount: 5000,
    rating: 0,
    reviewCount: 0,
    images: [],
    tags: [],
    attributes: [],
    whatsIncluded: [],
    goodToKnow: [],
    aboutExperience: '',
    cancellationPolicy: [],
  };
}

test('wedding Customize Event covers venue, stage, decoration, catering, photography, dj, and wedding entry', () => {
  const trackIds = new Set(WEDDING_CUSTOMIZE_TRACKS.map(t => t.id));
  for (const required of [
    'venue',
    'stage',
    'decoration',
    'catering',
    'photography',
    'dj',
    'entry',
  ]) {
    assert.equal(trackIds.has(required), true);
  }

  assert.equal(
    resolveServiceTrackId(makeService('venues-banquet', 'Heritage Lawn')),
    'venue',
  );
  assert.equal(
    resolveServiceTrackId(makeService('stage-backdrop', 'Royal Varmala Stage')),
    'stage',
  );
  assert.equal(
    resolveServiceTrackId(
      makeService('floral-decor', 'Marigold Mandap Decoration'),
    ),
    'decoration',
  );
  assert.equal(
    resolveServiceTrackId(
      makeService('catering-food-counters', 'Live Chaat & Wedding Buffet'),
    ),
    'catering',
  );
  assert.equal(
    resolveServiceTrackId(
      makeService('photography-videography', 'Candid & 4K Film Crew'),
    ),
    'photography',
  );
  assert.equal(
    resolveServiceTrackId(makeService('dj-sound', 'Club DJ & Dance Floor')),
    'dj',
  );
  assert.equal(
    resolveServiceTrackId(
      makeService('entrance-welcome-gate', 'Grand Baraat Entry Gate'),
    ),
    'entry',
  );
  assert.equal(
    matchesCustomizeTrack(
      makeService('decoration-ambiance', 'Cold Pyro Bridal Entry Aisle'),
      'entry',
    ),
    true,
  );
});

test('one-click draft persists selections and event details across auth hops', () => {
  const store = new Map();
  const originalStorage = globalThis.sessionStorage;
  globalThis.sessionStorage = {
    getItem: key => (store.has(key) ? store.get(key) : null),
    setItem: (key, val) => store.set(key, String(val)),
    removeItem: key => store.delete(key),
    clear: () => store.clear(),
  };

  try {
    saveOneClickDraft({
      step: 3,
      mode: 'custom',
      selections: [{ id: 'svc-1', title: 'Royal Mandap' }],
      details: { location: 'Jaipur', guestCount: 350 },
    });

    const restored = readOneClickDraft();
    assert.equal(restored?.step, 3);
    assert.equal(restored?.details?.location, 'Jaipur');
    assert.equal(restored?.details?.guestCount, 350);

    clearOneClickDraft();
    assert.equal(readOneClickDraft(), null);
  } finally {
    globalThis.sessionStorage = originalStorage;
  }
});
