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

const { buildCityOptions, searchCities } = load(
  'src/utils/locations/city-options.ts',
);
const { getAllStates, getCitiesByState } = load(
  'src/constants/indiaLocations.ts',
);
const { contactErrors, eventErrors, isClean, packageSuitsEvent } = load(
  'src/utils/one-click-booking/event-details.ts',
);

const { popular, others } = buildCityOptions();
const cities = [...popular, ...others];

test('the city list covers every state and thousands of towns', () => {
  assert.equal(getAllStates().length, 36);
  for (const { name } of getAllStates()) {
    assert.ok(getCitiesByState(name).length > 0, name);
  }
  assert.ok(cities.length > 3500);
});

test('every city can be told apart, even when two states share a name', () => {
  const values = cities.map(city => city.value);
  assert.equal(new Set(values).size, values.length);
  const state = value => cities.find(city => city.value === value)?.state;
  assert.equal(state('Udaipur'), 'Rajasthan');
  assert.equal(state('Udaipur, Tripura'), 'Tripura');
  assert.equal(state('Kota'), 'Rajasthan');
});

test('a city is stored by its plain name and found by its old one', () => {
  const search = typed => searchCities(typed, cities).map(city => city.value);
  assert.deepEqual(search('bangalore'), ['Bengaluru']);
  assert.equal(search('kota')[0], 'Kota');
  assert.equal(search('pun').includes('Kannapuram'), false);
});

const event = {
  eventType: 'Wedding',
  eventDate: dayjs().add(30, 'day').format('YYYY-MM-DD'),
  location: 'Jaipur',
  contactName: 'Test Customer',
  contactPhone: '+91 98765 43210',
};

test('the event step asks for the occasion, a coming date and the city', () => {
  assert.equal(isClean(eventErrors(event)), true);
  assert.deepEqual(
    Object.keys(eventErrors({ eventType: '', eventDate: '', location: ' ' })),
    ['eventType', 'eventDate', 'location'],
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
