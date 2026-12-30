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

const noop = () => undefined;

const { resolveBecomeVendorLoadState } = loadTsModule(
  'src/pages/become-vendor/helper.ts',
  {
    react: { useCallback: noop, useEffect: noop, useState: noop },
    '@tanstack/react-query': { useQuery: noop, useQueryClient: noop },
    antd: { message: {} },
    'react-i18next': { useTranslation: noop },
    '@/constants/routes': { ROUTES: {} },
    '@/constants/vendorApplication': {
      vendorDocumentsQueryKey: id => ['vendor-documents', id],
      vendorQueryKey: id => ['vendor-application', id],
    },
    '@/hooks/auth/use-auth': { useAuth: noop },
    '@/services/vendorService': { vendorService: {} },
    '@/utils/auth/auth-return': { withNextPath: (a, b) => `${a}?next=${b}` },
  },
);

test('resolveBecomeVendorLoadState never hangs on LoadingState when sessionFailed is true', () => {
  const failedState = resolveBecomeVendorLoadState({
    isLoading: false,
    isSignedIn: true,
    hasSession: false,
    sessionFailed: true,
    sessionError: 'Network unavailable',
    vendorId: undefined,
    applicationLoading: false,
    applicationError: false,
    hasVendor: false,
  });

  assert.deepEqual(failedState, {
    isLoading: false,
    error: true,
    errorMessage: 'Network unavailable',
    isGuest: true,
  });
});

test('resolveBecomeVendorLoadState handles booting, guest, customer, and vendor states accurately', () => {
  assert.equal(
    resolveBecomeVendorLoadState({
      isLoading: true,
      isSignedIn: false,
      hasSession: false,
      sessionFailed: false,
      applicationLoading: false,
      applicationError: false,
      hasVendor: false,
    }).isLoading,
    true,
  );

  assert.deepEqual(
    resolveBecomeVendorLoadState({
      isLoading: false,
      isSignedIn: false,
      hasSession: false,
      sessionFailed: false,
      applicationLoading: false,
      applicationError: false,
      hasVendor: false,
    }),
    {
      isLoading: false,
      error: false,
      errorMessage: undefined,
      isGuest: true,
    },
  );

  // Customer without vendor profile sees form right away
  assert.deepEqual(
    resolveBecomeVendorLoadState({
      isLoading: false,
      isSignedIn: true,
      hasSession: true,
      sessionFailed: false,
      vendorId: undefined,
      applicationLoading: false,
      applicationError: false,
      hasVendor: false,
    }),
    {
      isLoading: false,
      error: false,
      errorMessage: undefined,
      isGuest: false,
    },
  );

  // Existing vendor application shows error rather than spinning if /vendors/me fails
  assert.deepEqual(
    resolveBecomeVendorLoadState({
      isLoading: false,
      isSignedIn: true,
      hasSession: true,
      sessionFailed: false,
      vendorId: 'v-123',
      applicationLoading: false,
      applicationError: true,
      hasVendor: false,
    }),
    {
      isLoading: false,
      error: true,
      errorMessage: undefined,
      isGuest: false,
    },
  );
});

test('become-vendor chunk is preloaded, API warmup starts with auth, and verification docs prefetch in parallel', () => {
  const read = p => fs.readFileSync(path.join(ROOT, p), 'utf8');

  const entryPages = read('src/routes/entry-pages.ts');
  assert.match(entryPages, /export const loadBecomeVendorPage/);
  assert.match(entryPages, /\/\^\\\/become-a-vendor/);
  assert.match(entryPages, /preloadNextPages[\s\S]*loadBecomeVendorPage/);

  const appRouter = read('src/routes/AppRouter.tsx');
  assert.match(appRouter, /lazy\(loadBecomeVendorPage\)/);

  const authHelper = read('src/hooks/auth/use-auth/helper.ts');
  assert.match(authHelper, /warmUpApi\(\)/);

  const becomeHelper = read('src/pages/become-vendor/helper.ts');
  assert.match(becomeHelper, /vendorDocumentsQueryKey\(vendorId\)/);
  assert.match(becomeHelper, /prefetchQuery/);
  assert.match(becomeHelper, /if \(!session\)\s*\{\s*void refreshSession\(\);/);

  const storeHeader = read('src/components/storefront/store-header/index.tsx');
  assert.match(storeHeader, /onMouseEnter=\{header\.preloadBecomeVendor\}/);
  assert.match(storeHeader, /onFocus=\{header\.preloadBecomeVendor\}/);
  assert.match(
    storeHeader,
    /<MobileMenu[\s\S]*onOpenBecomeVendor=\{header\.openVendorApplication\}/,
  );
});
