import {test} from 'node:test';
import assert from 'node:assert/strict';
import {validateCreateAsset} from '../services/validateCreateAsset';

const now = new Date('2026-01-02T12:00:00Z');

const validAsset = {
  type: 'mutual_fund',
  name: '  Example fund  ',
  currentValue: {amount: '125.50', currency: 'INR'},
  investedAmount: {amount: '100.00', currency: 'INR'},
  valuationDate: '2026-01-01',
};

test('validates and converts an asset without decimal rounding', () => {
  const result = validateCreateAsset(validAsset, now);

  assert.equal(result.type, 'Mutual fund');
  assert.equal(result.name, 'Example fund');
  assert.equal(result.currentValuePaise, 12550n);
  assert.equal(result.investedAmountPaise, 10000n);
});

test('rejects an owner ID supplied by the app', () => {
  assert.throws(() =>
    validateCreateAsset({...validAsset, userId: 'someone-else'}, now),
  );
});

test('rejects invalid amounts, currencies and dates', () => {
  assert.throws(() =>
    validateCreateAsset(
      {...validAsset, currentValue: {amount: '1.999', currency: 'INR'}},
      now,
    ),
  );

  assert.throws(() =>
    validateCreateAsset(
      {...validAsset, currentValue: {amount: '10', currency: 'USD'}},
      now,
    ),
  );

  assert.throws(() =>
    validateCreateAsset(
      {...validAsset, valuationDate: '2026-01-03'},
      now,
    ),
  );
});

test('rejects invested amount for a bank account', () => {
  assert.throws(() =>
    validateCreateAsset({...validAsset, type: 'bank_account'}, now),
  );
});

test('accepts a zero-value bank account', () => {
  const result = validateCreateAsset(
    {
      type: 'bank_account',
      name: 'Example account',
      currentValue: {amount: '0', currency: 'INR'},
      valuationDate: '2026-01-01',
    },
    now,
  );

  assert.equal(result.currentValuePaise, 0n);
  assert.equal(result.investedAmountPaise, undefined);
});