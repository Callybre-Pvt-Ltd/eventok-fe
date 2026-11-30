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
