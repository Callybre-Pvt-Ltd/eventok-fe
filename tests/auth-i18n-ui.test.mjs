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

const ROUTES_MOCK = {
  ROUTES: {
    HOME: '/',
    LOGIN: '/login',
    REGISTER: '/register',
    COMPLETE_PROFILE: '/complete-profile',
    VENDOR_LOGIN: '/vendor-login',
    FORGOT_PASSWORD: '/forgot-password',
    SSO_CALLBACK: '/sso-callback',
    AUTH_CONTINUE: '/auth/continue',
    BECOME_VENDOR: '/become-a-vendor',
    ADMIN: '/admin',
    VENDOR: '/vendor',
    VENDOR_DASHBOARD: '/vendor/dashboard',
    VENDOR_PENDING: '/vendor/pending',
    ADMIN_DASHBOARD: '/admin/dashboard',
    CHECKOUT: '/checkout',
    CART: '/cart',
    ONE_CLICK_BOOKING: '/one-click-booking',
    PACKAGE_BUILDER: '/packages/custom',
  },
};

const authReturn = loadTsModule('src/utils/auth/auth-return.ts', {
  '@/constants/routes': ROUTES_MOCK,
});

const {
  getPostAuthPath,
  getSafeReturnPath,
  setAuthIntent,
  peekAuthIntent,
  clearAuthStorage,
  needsMobileCollection,
  needsPhoneVerification,
} = loadTsModule('src/utils/auth/post-auth.ts', {
  '@/constants/routes': ROUTES_MOCK,
  '@/utils/auth/auth-return': authReturn,
});

const { checkRouteAccess } = loadTsModule('src/routes/helper.ts', {
  '@/constants/routes': ROUTES_MOCK,
  '@/utils/auth/auth-return': authReturn,
  '@/utils/auth/post-auth': {
    getPostAuthPath,
    needsMobileCollection,
    needsPhoneVerification,
  },
});

function createMemoryStorage() {
  const map = new Map();
  return {
    getItem: key => (map.has(key) ? map.get(key) : null),
    setItem: (key, val) => map.set(key, String(val)),
    removeItem: key => map.delete(key),
    clear: () => map.clear(),
  };
}

test('post-auth routes each role cleanly and allows initial-launch vendor access', () => {
  assert.equal(getPostAuthPath('customer'), '/');
  assert.equal(getPostAuthPath('vendor', 'pending'), '/vendor/dashboard');
  assert.equal(getPostAuthPath('vendor', 'rejected'), '/vendor/dashboard');
  assert.equal(getPostAuthPath('vendor', 'approved'), '/vendor/dashboard');
  assert.equal(getPostAuthPath('admin'), '/admin/dashboard');
  assert.equal(getPostAuthPath('super_admin'), '/admin/dashboard');

  // Shopper returning from /checkout or /one-click-booking lands back cleanly
  assert.equal(getSafeReturnPath('/checkout', 'customer'), '/checkout');
  assert.equal(
    getSafeReturnPath('/one-click-booking', 'customer'),
    '/one-click-booking',
  );
  assert.equal(
    getSafeReturnPath('/packages/custom', 'customer'),
    '/packages/custom',
  );
  assert.equal(getSafeReturnPath('/admin/vendors', 'customer'), '/');
  assert.equal(getSafeReturnPath('/vendor/services', 'customer'), '/');

  // Initial-launch vendor & existing customer-with-vendorId access /vendor routes freely
  assert.equal(
    getSafeReturnPath('/vendor/dashboard', 'vendor', 'pending'),
    '/vendor/dashboard',
  );
  assert.equal(
    getSafeReturnPath('/vendor/dashboard', 'customer', 'pending', 'vendor-1'),
    '/vendor/dashboard',
  );
  assert.equal(
    getSafeReturnPath('/vendor/services', 'vendor', 'approved'),
    '/vendor/services',
  );

  // Admin can return to /admin paths
  assert.equal(
    getSafeReturnPath('/admin/bookings', 'admin'),
    '/admin/bookings',
  );
  assert.equal(
    getSafeReturnPath('/admin/super-admins', 'super_admin'),
    '/admin/super-admins',
  );
});

test('login returns to the page it was asked for, query string included', () => {
  const next = authReturn.withNextPath('/login', '/packages/p-1?from=home');
  assert.equal(
    authReturn.readNextPath(next.split('?').slice(1).join('?')),
    '/packages/p-1?from=home',
  );
  assert.equal(
    getSafeReturnPath('/shop?q=dj&max=5000', 'customer'),
    '/shop?q=dj&max=5000',
  );
  assert.equal(
    getSafeReturnPath('/become-a-vendor', 'customer'),
    '/become-a-vendor',
  );
});

test('return paths never leave the site or loop through the login pages', () => {
  for (const unsafe of [
    'https://evil.example/checkout',
    '//evil.example',
    '/\\evil.example',
    '/\t/evil.example',
    'javascript:alert(1)',
    '/login?next=/login',
    '/register',
    '/auth/continue',
  ]) {
    assert.equal(authReturn.isSafeNextPath(unsafe), false, unsafe);
  }
});

test('clearAuthStorage removes persisted auth intent and modal drafts', () => {
  const originalStorage = globalThis.sessionStorage;
  globalThis.sessionStorage = createMemoryStorage();
  try {
    setAuthIntent('vendor');
    assert.equal(peekAuthIntent(), 'vendor');
    clearAuthStorage();
    assert.equal(peekAuthIntent(), null);
  } finally {
    globalThis.sessionStorage = originalStorage;
  }
});

test('checkRouteAccess enforces role boundaries for customer, vendor, admin, super_admin', () => {
  assert.equal(
    checkRouteAccess({ id: '1', role: 'admin' }, ['admin', 'super_admin'])
      .allowed,
    true,
  );
  assert.equal(
    checkRouteAccess({ id: '2', role: 'super_admin' }, ['admin', 'super_admin'])
      .allowed,
    true,
  );
  assert.equal(
    checkRouteAccess({ id: '3', role: 'customer' }, ['admin']).allowed,
    false,
  );
  assert.equal(
    checkRouteAccess({ id: '4', role: 'vendor', vendorStatus: 'pending' }, [
      'vendor',
    ]).allowed,
    true,
  );
  assert.equal(
    checkRouteAccess(
      { id: '4b', role: 'customer', vendorId: 'v-1', vendorStatus: 'pending' },
      ['vendor'],
    ).allowed,
    true,
  );
  assert.equal(
    checkRouteAccess({ id: '5', role: 'vendor', vendorStatus: 'approved' }, [
      'vendor',
    ]).allowed,
    true,
  );
});

test('i18n locale files satisfy all static t() calls and namespaced string literals', () => {
  const localeDir = path.join(ROOT, 'src/i18n/locales/en');
  const localeData = {};
  for (const file of fs.readdirSync(localeDir)) {
    if (!file.endsWith('.ts')) continue;
    const mod = loadTsModule(path.posix.join('src/i18n/locales/en', file));
    const nsName =
      file === 'categories.ts'
        ? 'categoriesPage'
        : file === 'services.ts'
        ? 'servicesPage'
        : file.replace('.ts', '');
    localeData[nsName] = Object.values(mod)[0];
  }

  const hasKey = dotted => {
    const parts = dotted.split('.');
    const ns = localeData[parts[0]];
    if (!ns || typeof ns !== 'object') return false;
    const leaf = parts.slice(1).join('.');
    return (
      typeof ns[leaf] === 'string' ||
      (typeof ns[`${leaf}_one`] === 'string' &&
        typeof ns[`${leaf}_other`] === 'string')
    );
  };

  const walk = dir =>
    fs
      .readdirSync(dir, { withFileTypes: true })
      .flatMap(entry =>
        entry.isDirectory()
          ? walk(path.join(dir, entry.name))
          : [path.join(dir, entry.name)],
      );

  const missing = [];
  for (const file of walk(path.join(ROOT, 'src')).filter(f =>
    /\.(ts|tsx)$/.test(f),
  )) {
    if (file.includes(`${path.sep}i18n${path.sep}`)) continue;
    const txt = fs.readFileSync(file, 'utf8');
    for (const m of txt.matchAll(/\bt\(\s*['"]([a-zA-Z0-9_.-]+)['"]/g)) {
      if (!hasKey(m[1])) {
        missing.push(`${path.relative(ROOT, file)} -> ${m[1]}`);
      }
    }
  }

  assert.deepEqual(missing, []);
});

test('duplicate vendor-login page, WhatsApp query button, and deriveFallbackSession are removed', () => {
  assert.equal(
    fs.existsSync(path.join(ROOT, 'src/pages/vendor-login/index.tsx')),
    false,
  );
  const bookingCard = fs.readFileSync(
    path.join(ROOT, 'src/components/storefront/booking-card/index.tsx'),
    'utf8',
  );
  assert.equal(bookingCard.includes('WhatsAppButton'), false);
  assert.equal(bookingCard.includes('pdpAskQuery'), false);

  const useAuth = fs.readFileSync(
    path.join(ROOT, 'src/hooks/auth/use-auth/helper.ts'),
    'utf8',
  );
  assert.equal(useAuth.includes('deriveFallbackSession'), false);

  const mobileMenu = fs.readFileSync(
    path.join(ROOT, 'src/components/storefront/mobile-menu/index.tsx'),
    'utf8',
  );
  assert.equal(mobileMenu.includes('color={brandColors.white}'), true);

  // Registration includes Mobile Number, CustomerDashboard includes Become a Vendor,
  // and VendorBookings no longer masks customer contact details.
  const registerPage = fs.readFileSync(
    path.join(ROOT, 'src/pages/register/index.tsx'),
    'utf8',
  );
  assert.equal(registerPage.includes('auth.mobileNumber'), true);
  assert.equal(registerPage.includes('auth.emailAddress'), true);
  assert.equal(registerPage.includes('auth.createPassword'), true);

  const customerDashboard = fs.readFileSync(
    path.join(ROOT, 'src/pages/customer/dashboard/index.tsx'),
    'utf8',
  );
  assert.equal(customerDashboard.includes('ROUTES.BECOME_VENDOR'), true);
  assert.equal(customerDashboard.includes('customer.becomeVendor'), true);

  const vendorBookings = fs.readFileSync(
    path.join(ROOT, 'src/pages/vendor/bookings/index.tsx'),
    'utf8',
  );
  assert.equal(vendorBookings.includes('Customer phone hidden'), false);

  assert.equal(
    fs.existsSync(path.join(ROOT, 'src/components/vendor/become-vendor-modal')),
    false,
  );
});
