import {test} from 'node:test';
import assert from 'node:assert/strict';
import {Types} from 'mongoose';
import {Asset} from '../models/asset';

test('asset requires an owner, type, and name', () => {
  const asset = new Asset();

  const error = asset.validateSync();

  assert.ok(error);
  assert.ok(error.errors.userId);
  assert.ok(error.errors.type);
  assert.ok(error.errors.name);
});

test('asset accepts a valid type and trims its name', () => {
  const asset = new Asset({
    userId: new Types.ObjectId(),
    type: 'Mutual fund',
    name: '  Example fund  ',
  });

  assert.equal(asset.validateSync(), undefined);
  assert.equal(asset.name, 'Example fund');
  assert.equal(asset.currency, 'INR');
});

test('asset rejects an unsupported type', () => {
  const asset = new Asset({
    userId: new Types.ObjectId(),
    type: 'Unknown type',
    name: 'Example asset',
  });

  const error = asset.validateSync();

  assert.ok(error);
  assert.ok(error.errors.type);
});