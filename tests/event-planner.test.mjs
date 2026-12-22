import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import dayjs from 'dayjs';
import ts from 'typescript';

const ROOT = path.resolve(import.meta.dirname, '..');

/** Loads a TypeScript module and the project modules it imports. */
function load(relPath) {
  const source = fs.readFileSync(path.join(ROOT, relPath), 'utf8');
  const { outputText } = ts.transpileModule(source, {
    compilerOptions: {
      module: ts.ModuleKind.CommonJS,
      target: ts.ScriptTarget.ES2020,
      esModuleInterop: true,
    },
  });
  const mod = { exports: {} };
  const req = id => {
    if (id === 'dayjs') return dayjs;
    if (id.startsWith('@/')) return load(`src/${id.slice(2)}.ts`);
    if (id.startsWith('./')) {
      return load(path.join(path.dirname(relPath), `${id}.ts`));
    }
    throw new Error(`Unexpected import ${id} in ${relPath}`);
  };
  new Function('exports', 'module', 'require', outputText)(
    mod.exports,
    mod,
    req,
  );
  return mod.exports;
}

const { cleanPincode, placeLabel, stateFromPincode } = load(
  'src/utils/locations/pincode.ts',
);
const { contactErrors, eventErrors, isClean, packageSuitsEvent } = load(
  'src/utils/one-click-booking/event-details.ts',
);

test('a full PIN code fills in the state', () => {
  assert.equal(stateFromPincode('302001'), 'Rajasthan');
  assert.equal(stateFromPincode('452010'), 'Madhya Pradesh');
  assert.equal(stateFromPincode('682555'), 'Lakshadweep');
  assert.equal(stateFromPincode('682001'), 'Kerala');
  assert.equal(stateFromPincode('194101'), 'Ladakh');
});

test('an unfinished, wrong or shared PIN code never guesses a state', () => {
  for (const pincode of ['', '3020', '012345', '605001', '160017']) {
    assert.equal(stateFromPincode(pincode), undefined, pincode);
  }
});

test('typed PIN codes and places are tidied', () => {
  assert.equal(cleanPincode(' 452 010x9'), '452010');
  assert.equal(placeLabel(' Jaipur ', 'Rajasthan'), 'Jaipur, Rajasthan');
  assert.equal(placeLabel('Jaipur', ''), 'Jaipur');
});

const event = {
  eventType: 'Wedding',
  eventDate: dayjs().add(30, 'day').format('YYYY-MM-DD'),
  city: 'Jaipur',
  state: 'Rajasthan',
  contactName: 'Test Customer',
  contactPhone: '+91 98765 43210',
};

test('the event step asks for the occasion, a coming date and the city', () => {
  assert.equal(isClean(eventErrors(event)), true);
  assert.deepEqual(
    Object.keys(
      eventErrors({ eventType: '', eventDate: '', city: ' ', state: '' }),
    ),
    ['eventType', 'eventDate', 'city', 'state'],
  );
  const yesterday = dayjs().subtract(1, 'day').format('YYYY-MM-DD');
  assert.equal(isClean(eventErrors({ ...event, eventDate: yesterday })), false);
});

test('the last step asks for a name and a full phone number', () => {
  assert.equal(isClean(contactErrors(event)), true);
  assert.equal(
    isClean(contactErrors({ ...event, contactPhone: '98765' })),
    false,
  );
});

test('a wedding package is not offered for a birthday', () => {
  const wedding = { tier: 'classic', event_type: 'Wedding' };
  assert.equal(packageSuitsEvent(wedding, 'Reception'), true);
  assert.equal(packageSuitsEvent(wedding, 'Birthday'), false);
  assert.equal(
    packageSuitsEvent(
      { tier: 'vendor_bundle', event_type: 'Wedding' },
      'Birthday',
    ),
    true,
  );
});
