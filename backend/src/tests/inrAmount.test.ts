import {test} from 'node:test';
import assert from 'node:assert/strict';
import {inrToPaise} from '../utils/inrAmount';

test('converts rupees to exact paise', () => {
  assert.equal(inrToPaise('125.50'), 12550n);
  assert.equal(inrToPaise('5.1'), 510n);
  assert.equal(inrToPaise('0'), 0n);
});

test('accepts the largest supported amount', () => {
  assert.equal(
    inrToPaise('92233720368547758.07'),
    9223372036854775807n,
  );
});

test('rejects invalid or oversized amounts', () => {
  for (const value of ['', '-1', '1.999', '₹50', '92233720368547758.08']) {
    assert.throws(() => inrToPaise(value));
  }
});