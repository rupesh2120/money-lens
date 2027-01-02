import {test} from 'node:test';
import assert from 'node:assert/strict';
import {paiseToInr} from '../utils/inrAmount';

test('converts whole paise to rupee text', () => {
  assert.equal(paiseToInr(0n), '0.00');
  assert.equal(paiseToInr(5n), '0.05');
  assert.equal(paiseToInr(12550n), '125.50');
});

test('preserves large amounts without rounding', () => {
  assert.equal(
    paiseToInr(9223372036854775807n),
    '92233720368547758.07',
  );
});

test('rejects amounts outside the supported range', () => {
  assert.throws(() => paiseToInr(-1n));
  assert.throws(() => paiseToInr(9223372036854775808n));
});