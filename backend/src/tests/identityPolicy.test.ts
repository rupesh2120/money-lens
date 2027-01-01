import {test} from 'node:test';
import assert from 'node:assert/strict';
import {allowUnverifiedTestUser, requireVerifiedEmailForPassword} from '../services/identityPolicy';

test('unverified test accounts require development and the explicit flag', () => {
  assert.equal(allowUnverifiedTestUser('development', 'true'), true);
  assert.equal(allowUnverifiedTestUser('development', undefined), false);
  assert.equal(allowUnverifiedTestUser('development', 'false'), false);
  assert.equal(allowUnverifiedTestUser('staging', 'true'), false);
  assert.equal(allowUnverifiedTestUser('production', 'true'), false);
  assert.equal(allowUnverifiedTestUser(undefined, 'true'), false);
});

test('password sign-in requires a verified email', () => {
  assert.throws(() =>
    requireVerifiedEmailForPassword({
      signInProvider: 'password',
      emailVerified: false,
    }),
  );

  assert.throws(() =>
    requireVerifiedEmailForPassword({
      signInProvider: 'password',
    }),
  );

  assert.doesNotThrow(() =>
    requireVerifiedEmailForPassword({
      signInProvider: 'password',
      emailVerified: true,
    }),
  );
});
