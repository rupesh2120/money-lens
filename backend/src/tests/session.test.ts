import {requireVerifiedEmailForPassword} from '../services/identityPolicy';
import {test} from 'node:test';
import assert from 'node:assert/strict';
import express from 'express';
import request from 'supertest';
import {createSessionRouter} from '../routes/session';

test('session route requires a token and returns the verified identity', async () => {
  const previousEnv = process.env.APP_ENV;
  process.env.APP_ENV = 'development';

  const app = express();

  app.use(
    '/api/v1',
    createSessionRouter(async token => {
      if (token === 'unverified') {
        requireVerifiedEmailForPassword({signInProvider: 'password', emailVerified: false});
      }
      if (token !== 'test-token') {
        throw new Error('Invalid token');
      }

      return {uid: 'test-user'};
    }),
  );

  try {
    const missing = await request(app).get('/api/v1/session');
    assert.equal(missing.status, 401);

    const invalid = await request(app)
      .get('/api/v1/session')
      .set('Authorization', 'Bearer wrong-token');
    assert.equal(invalid.status, 401);

    const unverified = await request(app)
      .get('/api/v1/session')
      .set('Authorization', 'Bearer unverified');
    assert.equal(unverified.status, 403);
    assert.equal(unverified.body.code, 'EMAIL_VERIFICATION_REQUIRED');

    const valid = await request(app)
      .get('/api/v1/session')
      .set('Authorization', 'Bearer test-token');

    assert.equal(valid.status, 200);
    assert.deepEqual(valid.body, {
      status: 'ok',
      firebaseUid: 'test-user',
    });
  } finally {
    if (previousEnv === undefined) {
      delete process.env.APP_ENV;
    } else {
      process.env.APP_ENV = previousEnv;
    }
  }
});
