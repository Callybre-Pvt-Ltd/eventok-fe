import test from 'node:test';
import assert from 'node:assert';

// Mirrors src/utils/storefront/pricing.ts & src/components/storefront/image-color-customizer/helper.ts

function addonsSubtotal(addons) {
  if (!addons?.length) return 0;
  return addons.reduce((sum, a) => sum + a.unitPrice * a.quantity, 0);
}

function cartTotals(lines) {
  const subtotal = lines.reduce(
    (sum, line) =>
      sum + line.service.price * line.quantity + addonsSubtotal(line.addons),
    0,
  );
  const dueNow = lines.reduce((sum, line) => {
    const lineTotal =
      line.service.price * line.quantity + addonsSubtotal(line.addons);
    return sum + Math.round(lineTotal * 0.2);
  }, 0);
  const savings = lines.reduce(
    (sum, line) =>
      sum +
      Math.max(line.service.originalPrice - line.service.price, 0) *
        line.quantity,
    0,
  );
  return { subtotal, dueNow, dueLater: subtotal - dueNow, savings };
}

function encodeCustomizationShareParam(selection) {
  const json = JSON.stringify({
    imageId: selection.imageId,
    combinationName: selection.combinationName,
    selections: selection.selections,
  });
  return btoa(unescape(encodeURIComponent(json)));
}

function decodeCustomizationShareParam(raw) {
  if (!raw) return null;
  const json = decodeURIComponent(escape(atob(raw)));
  const parsed = JSON.parse(json);
  if (!parsed || !Array.isArray(parsed.selections)) return null;
  return {
    imageId: parsed.imageId,
    combinationName: parsed.combinationName ?? 'Custom Palette',
    selections: parsed.selections,
  };
}

test('cartTotals calculates 20% advance across service base + zero-commission add-ons', () => {
  const totals = cartTotals([
    {
      service: { price: 10300, originalPrice: 10300 },
      quantity: 1,
      addons: [
        { addonId: 'a1', name: 'Neon Sign', unitPrice: 1500, quantity: 2 },
      ],
    },
  ]);

  assert.strictEqual(totals.subtotal, 13300);
  assert.strictEqual(totals.dueNow, 2660);
  assert.strictEqual(totals.dueLater, 10640);
});

test('shareable colour customization parameter round-trips Golden & White balloons cleanly', () => {
  const encoded = encodeCustomizationShareParam({
    imageId: 'img-1',
    combinationName: 'Golden & White',
    selections: [
      {
        objectName: 'Balloons',
        colors: ['#D4AF37', '#FAF7F0'],
        colorNames: ['Metallic Gold', 'Pearl White'],
      },
    ],
  });

  const decoded = decodeCustomizationShareParam(encoded);
  assert.ok(decoded);
  assert.strictEqual(decoded.imageId, 'img-1');
  assert.strictEqual(decoded.combinationName, 'Golden & White');
  assert.strictEqual(decoded.selections[0].objectName, 'Balloons');
  assert.deepStrictEqual(decoded.selections[0].colors, ['#D4AF37', '#FAF7F0']);
});

// Mirrors src/pages/vendor/services/wizard/helper.ts & src/services/catalogService.ts
function toLegacyStrings(items) {
  return items
    .map(item =>
      item.quantity?.trim()
        ? `${item.quantity.trim()} · ${item.name.trim()}`
        : item.name.trim(),
    )
    .filter(Boolean);
}

function hydrateIncludedItems(structured, legacy) {
  if (structured?.length) {
    return structured.map(item => ({
      name: item.name,
      quantity: item.quantity ?? null,
      category: item.category ?? null,
    }));
  }
  return (legacy ?? []).map(line => {
    const parts = line.split('·').map(p => p.trim());
    if (parts.length === 2 && parts[0] && parts[1]) {
      return { name: parts[1], quantity: parts[0], category: null };
    }
    return { name: line, quantity: null, category: null };
  });
}

function mapIncludedItems(rawItems, legacyStrings) {
  if (rawItems?.length) {
    return rawItems.map(item => ({
      label: item.name,
      included: true,
      quantity: item.quantity ?? null,
      category: item.category ?? null,
    }));
  }
  return (legacyStrings ?? []).map(label => ({ label, included: true }));
}

test('structured included items hydrate, edit, convert to legacy strings, and clear cleanly', () => {
  const initial = [
    { name: 'Marigold Garlands', quantity: '15 strings', category: 'Florals' },
    { name: 'Haldi Seating Sofa', quantity: '1 set', category: 'Furniture' },
  ];
  assert.deepStrictEqual(toLegacyStrings(initial), [
    '15 strings · Marigold Garlands',
    '1 set · Haldi Seating Sofa',
  ]);

  // Edit category + quantity on item 0 and remove item 1
  const edited = [
    { ...initial[0], quantity: '25 strings', category: 'Backdrop' },
  ];
  const mappedForStorefront = mapIncludedItems(edited, toLegacyStrings(edited));
  assert.strictEqual(mappedForStorefront.length, 1);
  assert.strictEqual(mappedForStorefront[0].label, 'Marigold Garlands');
  assert.strictEqual(mappedForStorefront[0].quantity, '25 strings');
  assert.strictEqual(mappedForStorefront[0].category, 'Backdrop');
  assert.strictEqual(mappedForStorefront[0].included, true);

  // Empty included-item list renders empty cleanly
  assert.deepStrictEqual(hydrateIncludedItems([], []), []);
  assert.deepStrictEqual(mapIncludedItems([], []), []);
});

test('included items add zero extra charge and stay separate from paid add-ons in totals', () => {
  const withManyIncludedNoAddons = cartTotals([
    {
      service: {
        price: 15000,
        originalPrice: 15000,
        whatsIncluded: [
          { label: 'Balloon Arch', quantity: '200 pcs', included: true },
          { label: 'Setup Crew', quantity: '2 staff', included: true },
        ],
      },
      quantity: 1,
      addons: [],
    },
  ]);

  assert.strictEqual(withManyIncludedNoAddons.subtotal, 15000);
  assert.strictEqual(withManyIncludedNoAddons.dueNow, 3000);
  assert.strictEqual(withManyIncludedNoAddons.dueLater, 12000);

  const withEmptyIncludedAndPaidAddons = cartTotals([
    {
      service: { price: 15000, originalPrice: 15000, whatsIncluded: [] },
      quantity: 1,
      addons: [
        {
          addonId: 'extra-1',
          name: 'Live Photographer',
          unitPrice: 5000,
          quantity: 1,
        },
      ],
    },
  ]);

  assert.strictEqual(withEmptyIncludedAndPaidAddons.subtotal, 20000);
  assert.strictEqual(withEmptyIncludedAndPaidAddons.dueNow, 4000);
  assert.strictEqual(withEmptyIncludedAndPaidAddons.dueLater, 16000);
});

test("Domino's-style recommendation additions increase cart order value accurately", () => {
  const cakeCompanion = {
    service: { price: 1800, originalPrice: 1800, whatsIncluded: [] },
    quantity: 1,
    addons: [],
  };
  const balloonArchBase = {
    service: { price: 6500, originalPrice: 6500, whatsIncluded: [] },
    quantity: 1,
    addons: [
      {
        addonId: 'led-1',
        name: 'LED Happy Birthday Sign',
        unitPrice: 900,
        quantity: 1,
      },
    ],
  };

  const baseTotals = cartTotals([balloonArchBase]);
  const bundledTotals = cartTotals([balloonArchBase, cakeCompanion]);

  assert.strictEqual(baseTotals.subtotal, 7400);
  assert.strictEqual(bundledTotals.subtotal, 9200);
  assert.strictEqual(bundledTotals.dueNow, 1840);
  assert.strictEqual(bundledTotals.dueLater, 7360);
});
