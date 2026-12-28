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
    if (id in mocks) return mocks[id];
    throw new Error(`Unexpected import ${id} in ${relPath}`);
  };
  const fn = new Function('exports', 'module', 'require', transpiled);
  fn(mod.exports, mod, req);
  return mod.exports;
}

const addressServiceMod = loadTsModule('src/services/addressService.ts', {
  '@/api/client': {
    ApiError: class ApiError extends Error {},
    apiRequest: async () => [],
  },
});

const pincodeMod = loadTsModule('src/utils/locations/pincode.ts', {
  '@/constants/india-states': loadTsModule('src/constants/india-states.ts'),
});

const addressModalHelperMod = loadTsModule(
  'src/components/addresses/address-form-modal/helper.ts',
  { '@/utils/locations/pincode': pincodeMod },
);

const {
  normalizeAddress,
  normalizeAddressSnapshot,
  formatAddressSummary,
  buildBookingAddressPayload,
} = addressServiceMod;

const {
  getInitialAddressValues,
  normalizeFormToPayload,
  MOBILE_PATTERN,
  PINCODE_PATTERN,
} = addressModalHelperMod;

test('addressService normalizes backend saved address and formats address summary', () => {
  const addr = normalizeAddress({
    id: 'addr-1',
    user_id: 'user-1',
    full_name: 'Riya Kapoor',
    mobile_number: '+919826012345',
    house_flat_no: '402, Sky Gardens',
    street_area: 'Vijay Nagar',
    landmark: 'Near C21 Mall',
    city: 'Indore',
    state: 'Madhya Pradesh',
    pincode: '452010',
    address_type: 'HOME',
    is_default: true,
    created_at: '2026-12-01T10:00:00Z',
    updated_at: '2026-12-01T10:00:00Z',
  });

  assert.equal(addr.fullName, 'Riya Kapoor');
  assert.equal(addr.addressType, 'HOME');
  assert.equal(addr.isDefault, true);
  assert.equal(
    formatAddressSummary(addr),
    '402, Sky Gardens, Vijay Nagar, Near C21 Mall, Indore, Madhya Pradesh - 452010',
  );
});

test('normalizeAddressSnapshot accepts both snake_case backend and camelCase snapshot shapes', () => {
  const snap = normalizeAddressSnapshot({
    address_id: 'addr-1',
    full_name: 'Kabir Mehta',
    mobile_number: '+919876500000',
    house_flat_no: 'Plot 12',
    street_area: 'Malviya Nagar',
    city: 'Jaipur',
    state: 'Rajasthan',
    pincode: '302017',
    address_type: 'WORK',
  });
  assert.ok(snap);
  assert.equal(snap.fullName, 'Kabir Mehta');
  assert.equal(
    snap.formattedAddress,
    'Plot 12, Malviya Nagar, Jaipur, Rajasthan - 302017',
  );
  assert.equal(normalizeAddressSnapshot(null), null);
});

test('buildBookingAddressPayload uses address_id when unmodified and inline snapshot when edited', () => {
  const saved = normalizeAddress({
    id: 'addr-99',
    user_id: 'user-1',
    full_name: 'Ananya Verma',
    mobile_number: '+919826099999',
    house_flat_no: 'B-18',
    street_area: 'Saket Nagar',
    landmark: 'Near Mandir',
    city: 'Indore',
    state: 'Madhya Pradesh',
    pincode: '452018',
    address_type: 'HOME',
    is_default: true,
    created_at: '2026-12-01T10:00:00Z',
    updated_at: '2026-12-01T10:00:00Z',
  });

  // Matches saved address -> submits address_id cleanly for canonical backend snapshot
  const exact = buildBookingAddressPayload(saved, {
    fullName: 'Ananya Verma',
    mobileNumber: '+919826099999',
    venueAddress: 'B-18, Saket Nagar, Near Mandir',
    city: 'Indore',
    pincode: '452018',
  });
  assert.equal(exact.address_id, 'addr-99');
  assert.equal(exact.address_snapshot, null);

  // User changed venue/city inline -> submits snapshot override without mutating saved profile address
  const overridden = buildBookingAddressPayload(saved, {
    fullName: 'Ananya Verma',
    mobileNumber: '+919826099999',
    venueAddress: 'Grand Palace Lawn',
    city: 'Ujjain',
    pincode: '456010',
  });
  assert.equal(overridden.address_id, null);
  assert.ok(overridden.address_snapshot);
  assert.equal(overridden.address_snapshot.city, 'Ujjain');
  assert.equal(overridden.address_snapshot.house_flat_no, 'Grand Palace Lawn');
});

test('address form modal helper normalizes mobile numbers and pincodes accurately', () => {
  assert.equal(MOBILE_PATTERN.test('+91 9876543210'), true);
  assert.equal(MOBILE_PATTERN.test('9876543210'), true);
  assert.equal(MOBILE_PATTERN.test('12345'), false);

  assert.equal(PINCODE_PATTERN.test('452010'), true);
  assert.equal(PINCODE_PATTERN.test('45'), false);

  const initial = getInitialAddressValues(null, {
    fullName: 'Aarav',
    mobileNumber: '9876543210',
    city: 'Indore',
  });
  assert.equal(initial.fullName, 'Aarav');
  assert.equal(initial.addressType, 'HOME');
  assert.equal(initial.isDefault, true);

  const payload = normalizeFormToPayload({
    fullName: '  Aarav Sharma ',
    mobileNumber: '+91 98765-43210',
    houseFlatNo: ' 12A ',
    streetArea: ' MG Road ',
    landmark: '   ',
    city: ' Indore ',
    state: ' MP ',
    pincode: ' 452001 ',
    addressType: 'WORK',
    isDefault: false,
  });
  assert.equal(payload.mobileNumber, '+919876543210');
  assert.equal(payload.landmark, null);
  assert.equal(payload.addressType, 'WORK');
});

test('bookingService separates customer and vendor queries via explicit scope query param', () => {
  const src = fs.readFileSync(
    path.join(ROOT, 'src/services/bookingService.ts'),
    'utf8',
  );
  assert.match(src, /scope:\s*'client'/);
  assert.match(src, /scope:\s*'vendor'/);
});

const checkoutHelperSrc = fs.readFileSync(
  path.join(ROOT, 'src/pages/checkout/helper.ts'),
  'utf8',
);

const checkoutHelperMod = (() => {
  const src = checkoutHelperSrc;
  // Extract pure functions for fast node unit testing without DOM/Router deps.
  const transpiled = ts.transpileModule(src, {
    compilerOptions: {
      module: ts.ModuleKind.CommonJS,
      target: ts.ScriptTarget.ES2020,
    },
  }).outputText;
  const noopHook = () => ({});
  const mod = { exports: {} };
  const req = id => {
    if (id === 'react') {
      return {
        useCallback: fn => fn,
        useEffect: noopHook,
        useMemo: fn => fn(),
        useRef: v => ({ current: v }),
        useState: v => [typeof v === 'function' ? v() : v, noopHook],
      };
    }
    if (id === '@tanstack/react-query') {
      return {
        keepPreviousData: {},
        useQuery: () => ({ data: [] }),
        useQueryClient: () => ({ invalidateQueries: async () => {} }),
      };
    }
    if (id === 'antd')
      return { message: { error: noopHook, success: noopHook } };
    if (id === 'react-i18next')
      return { useTranslation: () => ({ t: k => k }) };
    if (id === 'react-router-dom') return { useNavigate: () => noopHook };
    if (id === '@/services/addressService') return addressServiceMod;
    if (id === '@/utils/locations/pincode') return pincodeMod;
    return new Proxy(
      {},
      {
        get: () => () => ({}),
      },
    );
  };
  const fn = new Function('exports', 'module', 'require', transpiled);
  fn(mod.exports, mod, req);
  return mod.exports;
})();

test('checkout validation allows order with selected address and date even without optional start time', () => {
  const { EMPTY_CHECKOUT_FORM, validateCheckoutForm, countPhoneDigits } =
    checkoutHelperMod;

  assert.equal(countPhoneDigits('+91 79743-29305'), 12);

  // Saved address prefilled venue/city/pincode/name/phone, user picked eventDate & agreed,
  // leaving optional eventTime blank — must validate cleanly!
  const validForm = {
    ...EMPTY_CHECKOUT_FORM,
    eventDate: '2026-12-25',
    eventTime: '',
    venue: 'house no 255/2, near omkareshwar mandir, district rajgarh',
    city: 'pilukhedi',
    state: 'Madhya Pradesh',
    pincode: '465667',
    name: 'Atharv_ Rege',
    phone: '+917974329305',
    agreed: true,
  };
  assert.deepEqual(validateCheckoutForm(validForm), {});

  // Incomplete checkout returns exact missing field keys for visual highlighting
  const missingDateAndTerms = {
    ...validForm,
    eventDate: '',
    agreed: false,
  };
  const errs = validateCheckoutForm(missingDateAndTerms);
  assert.equal(errs.eventDate, 'storefront.checkoutEventDateRequired');
  assert.equal(errs.agreed, 'storefront.checkoutTermsRequired');
  assert.equal(errs.venue, undefined);
  assert.equal(errs.city, undefined);

  // Short/invalid mobile number & incomplete address fields return exact field errors
  const badPhone = { ...validForm, phone: '12345' };
  assert.equal(
    validateCheckoutForm(badPhone).phone,
    'storefront.checkoutPhoneRequired',
  );

  const emptyAddress = {
    ...validForm,
    venue: '   ',
    city: '',
    state: '',
    pincode: '4656',
    name: '  ',
  };
  const addrErrs = validateCheckoutForm(emptyAddress);
  assert.equal(addrErrs.venue, 'storefront.checkoutVenueRequired');
  assert.equal(addrErrs.city, 'storefront.checkoutCityRequired');
  assert.equal(addrErrs.state, 'storefront.checkoutStateRequired');
  assert.equal(addrErrs.pincode, 'storefront.checkoutPincodeRequired');
  assert.equal(addrErrs.name, 'storefront.checkoutNameRequired');
});

test('checkout supports default, alternate, and newly added saved addresses for order payload and vendor snapshot', () => {
  const defaultAddr = normalizeAddress({
    id: 'addr-default',
    user_id: 'user-1',
    full_name: 'Atharv Rege',
    mobile_number: '+917974329305',
    house_flat_no: 'House 255/2',
    street_area: 'Near Omkareshwar Mandir',
    city: 'Pilukhedi',
    state: 'Madhya Pradesh',
    pincode: '465667',
    address_type: 'HOME',
    is_default: true,
    created_at: '2026-12-01T10:00:00Z',
    updated_at: '2026-12-01T10:00:00Z',
  });

  const alternateAddr = normalizeAddress({
    id: 'addr-work',
    user_id: 'user-1',
    full_name: 'Atharv Work',
    mobile_number: '+919826054321',
    house_flat_no: 'Suite 14, Sapphire Towers',
    street_area: 'AB Road',
    city: 'Indore',
    state: 'Madhya Pradesh',
    pincode: '452001',
    address_type: 'WORK',
    is_default: false,
    created_at: '2026-12-02T10:00:00Z',
    updated_at: '2026-12-02T10:00:00Z',
  });

  const newlyAddedAddr = normalizeAddress({
    id: 'addr-new-checkout',
    user_id: 'user-1',
    full_name: 'Priya Sharma',
    mobile_number: '+919811122233',
    house_flat_no: 'Rajwada Heritage Lawn',
    street_area: 'Central Avenue',
    landmark: 'Opposite City Palace',
    city: 'Ujjain',
    state: 'Madhya Pradesh',
    pincode: '456001',
    address_type: 'OTHER',
    is_default: false,
    created_at: '2026-12-21T10:00:00Z',
    updated_at: '2026-12-21T10:00:00Z',
  });

  // Switching to an alternate saved address sends alternate address_id cleanly
  const alternatePayload = buildBookingAddressPayload(alternateAddr, {
    fullName: alternateAddr.fullName,
    mobileNumber: alternateAddr.mobileNumber,
    venueAddress: 'Suite 14, Sapphire Towers, AB Road',
    city: 'Indore',
    pincode: '452001',
  });
  assert.equal(alternatePayload.address_id, 'addr-work');
  assert.equal(alternatePayload.address_snapshot, null);

  // Adding a new address during checkout sends the newly created address_id cleanly
  const newPayload = buildBookingAddressPayload(newlyAddedAddr, {
    fullName: 'Priya Sharma',
    mobileNumber: '+919811122233',
    venueAddress: 'Rajwada Heritage Lawn, Central Avenue, Opposite City Palace',
    city: 'Ujjain',
    pincode: '456001',
  });
  assert.equal(newPayload.address_id, 'addr-new-checkout');
  assert.equal(newPayload.address_snapshot, null);

  // Vendor booking view receives normalized immutable address snapshot matching the selected checkout address
  const vendorVisibleSnapshot = normalizeAddressSnapshot({
    address_id: newlyAddedAddr.id,
    full_name: newlyAddedAddr.fullName,
    mobile_number: newlyAddedAddr.mobileNumber,
    house_flat_no: newlyAddedAddr.houseFlatNo,
    street_area: newlyAddedAddr.streetArea,
    landmark: newlyAddedAddr.landmark,
    city: newlyAddedAddr.city,
    state: newlyAddedAddr.state,
    pincode: newlyAddedAddr.pincode,
    address_type: newlyAddedAddr.addressType,
  });
  assert.ok(vendorVisibleSnapshot);
  assert.equal(vendorVisibleSnapshot.city, 'Ujjain');
  assert.equal(vendorVisibleSnapshot.fullName, 'Priya Sharma');
  assert.notEqual(defaultAddr.id, alternateAddr.id);
});

test('checkout prevents duplicate submissions, shows inline error on failure, and redirects on success', () => {
  assert.match(checkoutHelperSrc, /placingLockRef/);
  assert.match(checkoutHelperSrc, /setFailureMessage\(res\.error/);
  assert.match(
    checkoutHelperSrc,
    /navigate\(\s*`\$\{ROUTES\.CUSTOMER_BOOKINGS\}\?confirmed=/,
  );
});

test('storefront header and mobile menu remove the header location selector while keeping address flows', () => {
  const headerIdx = fs.readFileSync(
    path.join(ROOT, 'src/components/storefront/store-header/index.tsx'),
    'utf8',
  );
  const headerHelper = fs.readFileSync(
    path.join(ROOT, 'src/components/storefront/store-header/helper.ts'),
    'utf8',
  );
  const mobileMenu = fs.readFileSync(
    path.join(ROOT, 'src/components/storefront/mobile-menu/index.tsx'),
    'utf8',
  );
  assert.equal(/LocationChip|openLocation|locationOpen/.test(headerIdx), false);
  assert.equal(/locationOpen|CITY_STORAGE_KEY/.test(headerHelper), false);
  assert.equal(/onOpenLocation|setLocation/.test(mobileMenu), false);

  // Saved addresses stay intact on Profile and Checkout
  const profileSrc = fs.readFileSync(
    path.join(ROOT, 'src/pages/customer/profile/index.tsx'),
    'utf8',
  );
  const checkoutSrc = fs.readFileSync(
    path.join(ROOT, 'src/pages/checkout/index.tsx'),
    'utf8',
  );
  assert.match(profileSrc, /savedAddressesTitle/);
  assert.match(checkoutSrc, /AddressSelector/);
});
