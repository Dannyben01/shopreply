import { createRequire } from 'node:module';
import assert from 'node:assert/strict';

const require = createRequire(import.meta.url);
const core = require('../src/core.js');

const items = [
  { name: 'Blue Ankara Gown', price: 18500, stock: 6, keys: 'blue gown dress ankara' },
  { name: 'Red Heels', price: 22000, stock: 0, keys: 'red heels shoe sandals' },
  { name: 'White Sneakers', price: 35000, stock: 12, keys: 'white sneakers shoe trainers' },
];
const zones = [
  { city: 'Lagos', fee: 2500 },
  { city: 'Port Harcourt', fee: 3500 },
];

// Matching: known item found, unknown item returns null (never invent).
assert.equal(core.matchItem('how much is the blue gown?', items).name, 'Blue Ankara Gown');
assert.equal(core.matchItem('do you sell iPhone 15?', items), null);

// Delivery zone detection.
assert.equal(core.findZone('deliver to Port Harcourt please', zones).fee, 3500);
assert.equal(core.findZone('deliver to my house', zones), null);

// Totals: 1 gown + Port Harcourt delivery = ₦22,000.
const total = core.orderTotal(items[0], 1, zones[1]);
assert.equal(total.subtotal, 18500);
assert.equal(total.total, 22000);

// Quantity is clamped so a typo cannot create a huge order.
assert.equal(core.orderTotal(items[2], 999, zones[0]).qty, 10);

// Negotiation floor is 5% off, rounded to nearest ₦100.
assert.equal(core.bestPrice(18500), 17600);
assert.ok(core.bestPrice(22000) >= 22000 * 0.94);

// Formatting uses naira.
assert.equal(core.fmt(22000), '₦22,000');

console.log('All ShopReply core tests passed.');
