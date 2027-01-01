import {test} from 'node:test';
import assert from 'node:assert/strict';
import {Types} from 'mongoose';
import {Valuation} from '../models/valuation';
import {inrToPaise} from '../utils/inrAmount';

test('valuation requires an owner, asset, value, and date', () => {
  const valuation = new Valuation();
  const error = valuation.validateSync();

  assert.ok(error);
  assert.ok(error.errors.userId);
  assert.ok(error.errors.assetId);
  assert.ok(error.errors.valuePaise);
  assert.ok(error.errors.valuationDate);
});

test('valuation accepts a valid date and exact value', () => {
  const valuation = new Valuation({
    userId: new Types.ObjectId(),
    assetId: new Types.ObjectId(),
    valuePaise: inrToPaise('125.50'),
    valuationDate: '2024-02-29',
  });

  assert.equal(valuation.validateSync(), undefined);
  assert.equal(valuation.valuePaise, 12550n);
  assert.equal(valuation.currency, 'INR');
  assert.equal(valuation.source, 'manual');
});

test('valuation rejects an invalid date and negative value', () => {
  const valuation = new Valuation({
    userId: new Types.ObjectId(),
    assetId: new Types.ObjectId(),
    valuePaise: -1n,
    valuationDate: '2023-02-29',
  });

  const error = valuation.validateSync();

  assert.ok(error);
  assert.ok(error.errors.valuePaise);
  assert.ok(error.errors.valuationDate);
});