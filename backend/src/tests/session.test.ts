import {test} from 'node:test';
import assert from 'node:assert/strict';
import express from 'express';
import request from 'supertest';
import {createSessionRouter} from '../routes/session';

test('session route requires and verifies a token', async () => {
  const previousEnv = process.env.APP_ENV;
  process.env.APP_ENV = 'development';

  const app = express();

  app.use(
    '/api/v1',
    createSessionRouter(async token => {
      if (token !== 'test-token') {
        throw new Error('Invalid token');
      }
    }),
  );

  try {
    const missing = await request(app).get('/api/v1/session');
    assert.equal(missing.status, 401);

    const invalid = await request(app)
      .get('/api/v1/session')
      .set('Authorization', 'Bearer wrong-token');
    assert.equal(invalid.status, 401);

    const valid = await request(app)
      .get('/api/v1/session')
      .set('Authorization', 'Bearer test-token');
    assert.equal(valid.status, 200);
    assert.deepEqual(valid.body, {status: 'ok'});
  } finally {
    if (previousEnv === undefined) {
      delete process.env.APP_ENV;
    } else {
      process.env.APP_ENV = previousEnv;
    }
  }
});