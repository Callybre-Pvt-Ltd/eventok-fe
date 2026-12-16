import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import ts from 'typescript';

const ROOT = path.resolve(import.meta.dirname, '..');

class MockApiError extends Error {
  constructor(message, code = 'UNKNOWN', status = 0) {
    super(message);
    this.code = code;
    this.status = status;
  }
}

function loadMiscService(clientOverrides = {}) {
  const fullPath = path.join(ROOT, 'src/services/miscService.ts');
  const src = fs.readFileSync(fullPath, 'utf8');
  const transpiled = ts.transpileModule(src, {
    compilerOptions: {
      module: ts.ModuleKind.CommonJS,
      target: ts.ScriptTarget.ES2020,
    },
  }).outputText;

  const mod = { exports: {} };
  const req = id => {
    if (id === '@/api/client') {
      return {
        ApiError: MockApiError,
        apiRequest: clientOverrides.apiRequest ?? (async () => ({})),
        apiRequestPaginated:
          clientOverrides.apiRequestPaginated ?? (async () => ({ items: [] })),
      };
    }
    if (id.startsWith('@/')) return {};
    throw new Error(`Unexpected import ${id}`);
  };
  const fn = new Function('exports', 'module', 'require', transpiled);
  fn(mod.exports, mod, req);
  return mod.exports;
}

test('buildVendorAnalyticsFromRows aggregates totals, active/inactive split and daily series', () => {
  const { buildVendorAnalyticsFromRows } = loadMiscService();

  const result = buildVendorAnalyticsFromRows(
    [
      { status: 'APPROVED', created_at: '2026-12-10T08:15:00Z' },
      { status: 'APPROVED', created_at: '2026-12-12T10:00:00Z' },
      { status: 'PENDING', created_at: '2026-12-12T11:00:00Z' },
      { status: 'UNDER_REVIEW', created_at: '2026-12-12T14:30:00Z' },
      { status: 'REJECTED', created_at: '2026-11-01T09:00:00Z' },
    ],
    '2026-12-10',
    '2026-12-13',
  );

  assert.equal(result.total, 5);
  assert.equal(result.active, 2);
  assert.equal(result.inactive, 3);
  assert.deepEqual(result.byStatus, {
    APPROVED: 2,
    PENDING: 1,
    UNDER_REVIEW: 1,
    REJECTED: 1,
  });
  assert.deepEqual(result.registrations, [
    { date: '2026-12-10', count: 1 },
    { date: '2026-12-11', count: 0 },
    { date: '2026-12-12', count: 3 },
    { date: '2026-12-13', count: 0 },
  ]);
  assert.equal(result.registrationsInRange, 4);
});

test('getVendorAnalytics uses `from`/`to` query params and falls back when endpoint returns 404', async () => {
  const seenCalls = [];
  const { analyticsService } = loadMiscService({
    apiRequest: async (reqPath, opts) => {
      seenCalls.push({ reqPath, opts });
      throw new MockApiError('Not found', 'NOT_FOUND', 404);
    },
    apiRequestPaginated: async (reqPath, opts) => {
      seenCalls.push({ reqPath, opts });
      return {
        items: [
          { status: 'APPROVED', created_at: '2026-12-14T09:00:00Z' },
          { status: 'PENDING', created_at: '2026-12-15T12:00:00Z' },
        ],
        pages: 1,
      };
    },
  });

  const res = await analyticsService.getVendorAnalytics(
    '2026-12-14',
    '2026-12-16',
  );

  assert.equal(res.error, null);
  assert.equal(seenCalls[0].reqPath, '/admin/analytics/vendors');
  assert.deepEqual(seenCalls[0].opts, {
    query: { from: '2026-12-14', to: '2026-12-16' },
  });
  assert.equal(seenCalls[1].reqPath, '/admin/vendors');
  assert.equal(res.data.total, 2);
  assert.equal(res.data.active, 1);
  assert.equal(res.data.inactive, 1);
  assert.equal(res.data.registrationsInRange, 2);
});
