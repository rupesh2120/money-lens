import {test} from 'node:test';
import assert from 'node:assert/strict';
import {User} from '../models/user';

test('user requires an identity provider ID', () => {
  const user = new User();

  const error = user.validateSync();

  assert.ok(error);
  assert.ok(error.errors.authProviderId);
});

test('user defaults to INR and accepts a valid profile', () => {
  const user = new User({
    authProviderId: 'test-user-123',
    name: '  Alex  ',
  });

  const error = user.validateSync();

  assert.equal(error, undefined);
  assert.equal(user.name, 'Alex');
  assert.equal(user.currency, 'INR');
});