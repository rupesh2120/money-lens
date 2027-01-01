import {test} from 'node:test';
import assert from 'node:assert/strict';
import {isValidValuationDate} from '../utils/valuationDate';

test('accepts today and earlier real dates', () => {
  const now = new Date('2026-01-01T12:00:00Z');

  assert.equal(isValidValuationDate('2026-01-01', now), true);
  assert.equal(isValidValuationDate('2024-02-29', now), true);
});

test('rejects future and invalid dates', () => {
  const now = new Date('2026-01-01T12:00:00Z');

  assert.equal(isValidValuationDate('2026-01-02', now), false);
  assert.equal(isValidValuationDate('2023-02-29', now), false);
  assert.equal(isValidValuationDate('01-01-2026', now), false);
});

test('uses the calendar day in India', () => {
  // It is already January 2 in India at this UTC time.
  const now = new Date('2026-01-01T20:00:00Z');

  assert.equal(isValidValuationDate('2026-01-02', now), true);
  assert.equal(isValidValuationDate('2026-01-03', now), false);
});