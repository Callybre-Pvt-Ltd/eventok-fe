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

const addressModalHelperMod = loadTsModule(
  'src/components/addresses/address-form-modal/helper.ts',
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
