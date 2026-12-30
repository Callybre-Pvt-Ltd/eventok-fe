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
const postAuth = loadTsModule('src/utils/auth/post-auth.ts', {
  '@/constants/routes': ROUTES_MOCK,
  '@/utils/auth/auth-return': authReturn,
});
const routesHelper = loadTsModule('src/routes/helper.ts', {
  '@/constants/routes': ROUTES_MOCK,
  '@/utils/auth/auth-return': authReturn,
  '@/utils/auth/post-auth': postAuth,
});

test('needsMobileCollection and needsPhoneVerification separate DB storage from SMS OTP verification', () => {
  const {
    needsMobileCollection,
    needsPhoneVerification,
    normalizeIndianOrE164Phone,
    isValidPhoneInput,
  } = postAuth;

  assert.equal(normalizeIndianOrE164Phone('9876543210'), '+919876543210');
  assert.equal(normalizeIndianOrE164Phone('+91 98765-43210'), '+919876543210');
  assert.equal(isValidPhoneInput('9876543210'), true);
  assert.equal(isValidPhoneInput('12345'), false);

  // Google user without phone -> mandatory collection + verification both required
  assert.equal(
    needsMobileCollection({
      role: 'customer',
      phone: '',
    }),
    true,
  );
  assert.equal(
    needsPhoneVerification({
      role: 'customer',
      phone: '',
      phoneVerified: false,
    }),
    true,
  );

  // Customer with mobile saved in DB before SMS verification -> collection satisfied,
  // while phoneVerified stays false until SMS OTP succeeds.
  assert.equal(
    needsMobileCollection({
      role: 'customer',
      phone: '+919876543210',
    }),
    false,
  );
  assert.equal(
    needsPhoneVerification({
      role: 'customer',
      phone: '+919876543210',
      phoneVerified: false,
    }),
    true,
  );

  // Customer with SMS-verified phone -> neither gate triggers
  assert.equal(
    needsMobileCollection({
      role: 'customer',
      phone: '+919876543210',
    }),
    false,
  );
  assert.equal(
    needsPhoneVerification({
      role: 'customer',
      phone: '+919876543210',
      phoneVerified: true,
    }),
    false,
  );

  // Vendor follows the same separation rule
  assert.equal(
    needsMobileCollection({
      role: 'vendor',
      phone: '+919876543210',
    }),
    false,
  );
  assert.equal(
    needsPhoneVerification({
      role: 'vendor',
      phone: '+919876543210',
      phoneVerified: false,
    }),
    true,
  );

  // Internal staff accounts stay accessible
  assert.equal(
    needsMobileCollection({
      role: 'admin',
      phone: '',
    }),
    false,
  );
  assert.equal(
    needsPhoneVerification({
      role: 'admin',
      phone: '',
      phoneVerified: false,
    }),
    false,
  );
});

test('getMandatoryProfileRedirect enforces missing mobile collection without blocking pending SMS users', () => {
  const { getMandatoryProfileRedirect } = routesHelper;
  const incompleteGoogleUser = {
    id: 'u1',
    email: 'google@example.com',
    name: 'Google Shopper',
    phone: '',
    phoneVerified: false,
    role: 'customer',
    city: '',
    createdAt: '2026-12-28T00:00:00Z',
  };
  const pendingSmsUser = {
    ...incompleteGoogleUser,
    phone: '+919876543210',
    phoneVerified: false,
  };
  const verifiedUser = {
    ...incompleteGoogleUser,
    phone: '+919876543210',
    phoneVerified: true,
  };

  assert.equal(
    getMandatoryProfileRedirect(incompleteGoogleUser, '/customer/profile'),
    '/complete-profile?next=%2Fcustomer%2Fprofile',
  );
  assert.equal(
    getMandatoryProfileRedirect(incompleteGoogleUser, '/customer/bookings'),
    '/complete-profile?next=%2Fcustomer%2Fbookings',
  );
  assert.equal(
    getMandatoryProfileRedirect(incompleteGoogleUser, '/complete-profile'),
    null,
  );
  assert.equal(
    getMandatoryProfileRedirect(pendingSmsUser, '/customer/bookings'),
    null,
  );
  assert.equal(
    getMandatoryProfileRedirect(verifiedUser, '/customer/bookings'),
    null,
  );
});

test('registration, login, auth-continue, checkout, and profile separate email OTP, DB mobile collection, and SMS OTP', () => {
  const read = p => fs.readFileSync(path.join(ROOT, p), 'utf8');

  const authSvc = read('src/services/authService.ts');
  assert.match(authSvc, /phone_verified/);
  assert.match(authSvc, /\/users\/me\/phone\/send-otp/);
  assert.match(authSvc, /\/users\/me\/phone\/verify-otp/);
  assert.match(authSvc, /\/users\/me\/phone\/status/);

  const registerHelper = read('src/pages/register/helper.ts');
  const registerPage = read('src/pages/register/index.tsx');
  assert.match(registerHelper, /finalizePostEmailVerification/);
  assert.match(registerHelper, /verifyPhone/);
  assert.match(registerHelper, /authService\.getPhoneVerificationStatus/);
  assert.match(registerHelper, /registerSuccessMobilePending/);
  assert.match(registerPage, /auth\.name/);
  assert.match(registerPage, /MobileOtpPanel/);
  assert.match(registerPage, /allowSaveWithoutSms/);

  const completeHelper = read('src/pages/complete-profile/helper.ts');
  const completePage = read('src/pages/complete-profile/index.tsx');
  assert.match(completeHelper, /needsMobileCollection/);
  assert.match(completeHelper, /handleSavedUnverified/);
  assert.match(completePage, /allowSaveWithoutSms/);
  assert.match(completePage, /onSavedUnverified=\{handleSavedUnverified\}/);

  const loginHelper = read('src/pages/login/helper.ts');
  const authContinueHelper = read('src/pages/auth-continue/helper.ts');
  assert.match(loginHelper, /needsMobileCollection/);
  assert.match(loginHelper, /COMPLETE_PROFILE/);
  assert.match(authContinueHelper, /needsMobileCollection/);
  assert.match(authContinueHelper, /COMPLETE_PROFILE/);

  const profileHelper = read('src/pages/customer/profile/helper.ts');
  const profilePage = read('src/pages/customer/profile/index.tsx');
  const customerLocale = read('src/i18n/locales/en/customer.ts');
  assert.match(profileHelper, /handlePhoneVerified/);
  assert.match(profileHelper, /handlePhoneSavedPending/);
  assert.equal(profileHelper.includes('phone: normalizedPhone'), false);
  assert.match(profilePage, /MobileOtpPanel/);
  assert.match(profilePage, /allowSaveWithoutSms/);
  assert.match(profilePage, /phoneVerifiedBadge/);
  assert.match(profilePage, /phoneUnverifiedBadge/);
  assert.match(profilePage, /emailLabel/);
  assert.match(
    customerLocale,
    /phoneUnverifiedBadge:\s*'Pending Verification'/,
  );

  const checkoutHelper = read('src/pages/checkout/helper.ts');
  const oneClickHelper = read('src/pages/one-click-booking/helper.ts');
  assert.match(checkoutHelper, /needsMobileCollection/);
  assert.match(oneClickHelper, /needsMobileCollection/);

  const adminCustomers = read('src/pages/admin/customers/index.tsx');
  const adminSvc = read('src/services/adminService.ts');
  assert.match(adminCustomers, /phoneVerified/);
  assert.match(adminCustomers, /Pending Verification/);
  assert.match(adminSvc, /phone_verified/);

  const otpHelper = read('src/components/auth/mobile-otp-panel/helper.ts');
  const otpIndex = read('src/components/auth/mobile-otp-panel/index.tsx');
  const authLocale = read('src/i18n/locales/en/auth.ts');
  assert.match(otpHelper, /getPhoneVerificationStatus/);
  assert.match(otpHelper, /saveMobileOnly/);
  assert.match(otpHelper, /statusResolved/);
  assert.match(otpHelper, /missingConfigKeys/);
  assert.match(otpHelper, /smsAvailableNow/);
  assert.match(otpHelper, /smsStillUnavailable/);
  assert.match(otpIndex, /allowSaveWithoutSms/);
  assert.equal(otpIndex.includes('smsPendingSaveNotice'), false);
  assert.equal(otpIndex.includes('smsNotConfiguredNotice'), false);
  assert.equal(otpIndex.includes('smsMissingVarsHint'), false);
  assert.equal(authLocale.includes('smsPendingSaveNotice'), false);
  assert.equal(
    authLocale.includes(
      'SMS OTP delivery is not configured on the backend yet',
    ),
    false,
  );
  assert.match(
    otpIndex,
    /disabled=\{smsUnconfigured \|\| \(checkingStatus && !statusResolved\)\}/,
  );
  assert.match(otpIndex, /checkSmsAvailability\(true\)/);
  assert.match(authSvc, /\[404,\s*405,\s*501\]\.includes\(error\.status\)/);
});

test('getPhoneVerificationStatus falls back cleanly on 404 while surfacing server errors', async () => {
  class MockApiError extends Error {
    constructor(message, code = 'UNKNOWN', status = 0) {
      super(message);
      this.code = code;
      this.status = status;
    }
  }

  const makeAuthService = handler =>
    loadTsModule('src/services/authService.ts', {
      '@/utils/auth/post-auth': postAuth,
      '@/api/client': {
        ApiError: MockApiError,
        apiRequest: handler,
      },
    }).authService;

  const missingEndpointSvc = makeAuthService(async () => {
    throw new MockApiError('Not Found', 'HTTP_404', 404);
  });
  const missingRes = await missingEndpointSvc.getPhoneVerificationStatus();
  assert.equal(missingRes.error, null);
  assert.equal(missingRes.data.sms_configured, false);
  assert.deepEqual(missingRes.data.missing_config, ['SMS_PROVIDER']);

  const serverErrorSvc = makeAuthService(async () => {
    throw new MockApiError('Internal Server Error', 'HTTP_500', 500);
  });
  const errorRes = await serverErrorSvc.getPhoneVerificationStatus();
  assert.equal(errorRes.data, null);
  assert.equal(errorRes.error, 'Internal Server Error');
});

test('formatPhoneSubmitError gives actionable guidance on duplicate mobile conflict errors', () => {
  const noop = () => {};
  const { formatPhoneSubmitError } = loadTsModule(
    'src/components/auth/mobile-otp-panel/helper.ts',
    {
      react: {
        useCallback: fn => fn,
        useEffect: noop,
        useRef: v => ({ current: v }),
        useState: v => [v, noop],
      },
      antd: { message: { success: noop } },
      'react-i18next': { useTranslation: () => ({ t: k => k }) },
      '@/services/authService': { authService: {} },
      '@/theme': { useTheme: () => ({ palette: {} }) },
      '@/utils/auth/post-auth': postAuth,
    },
  );

  const authLocale = fs.readFileSync(
    path.join(ROOT, 'src/i18n/locales/en/auth.ts'),
    'utf8',
  );
  assert.match(authLocale, /phoneAlreadyRegisteredHint/);

  const t = key => `i18n:${key}`;
  assert.equal(
    formatPhoneSubmitError('Phone number is already registered', t),
    'i18n:auth.phoneAlreadyRegisteredHint',
  );
  assert.equal(
    formatPhoneSubmitError(
      'This mobile number is already registered to another account',
      t,
    ),
    'i18n:auth.phoneAlreadyRegisteredHint',
  );
  assert.equal(
    formatPhoneSubmitError('OTP verification failed', t),
    'OTP verification failed',
  );
  assert.equal(formatPhoneSubmitError('   ', t), 'i18n:common.error');

  const otpHelperSrc = fs.readFileSync(
    path.join(ROOT, 'src/components/auth/mobile-otp-panel/helper.ts'),
    'utf8',
  );
  assert.equal(
    (otpHelperSrc.match(/formatPhoneSubmitError\(/g) || []).length >= 4,
    true,
  );
});
