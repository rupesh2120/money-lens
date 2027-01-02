import {test} from 'node:test';
import assert from 'node:assert/strict';
import express from 'express';
import request from 'supertest';
import {createAssetsRouter} from '../routes/assets';

test('creates an asset for the verified user', async () => {
  const previousEnv = process.env.APP_ENV;
  process.env.APP_ENV = 'development';

  const owners: string[] = [];
  const app = express();

  app.use(
    '/api/v1',
    createAssetsRouter(
      async token => {
        if (token !== 'valid-token') throw new Error('Invalid token');
        return {uid: 'firebase-user-a'};
      },
      async uid => ({
        id: `profile-${uid}`,
        currency: 'INR',
      }),
      async () => ({items: [], hasMore: false}),
      async (userId, _key, input) => {
        owners.push(userId);
        assert.equal(input.currentValuePaise, 12550n);
        return {id: 'asset-1'};
      },
    ),
  );

  const body = {
    type: 'mutual_fund',
    name: 'Example fund',
    currentValue: {amount: '125.50', currency: 'INR'},
    valuationDate: '2020-01-01',
  };

  try {
    const missingToken = await request(app)
      .post('/api/v1/assets')
      .set('Idempotency-Key', 'example-save-key-123')
      .send(body);

    assert.equal(missingToken.status, 401);

    const invalidBody = await request(app)
      .post('/api/v1/assets')
      .set('Authorization', 'Bearer valid-token')
      .set('Idempotency-Key', 'example-save-key-123')
      .send({...body, userId: 'someone-else'});

    assert.equal(invalidBody.status, 400);
    assert.equal(owners.length, 0);

    const success = await request(app)
      .post('/api/v1/assets')
      .set('Authorization', 'Bearer valid-token')
      .set('Idempotency-Key', 'example-save-key-123')
      .send(body);

    assert.equal(success.status, 201);
    assert.equal(success.body.id, 'asset-1');
    assert.deepEqual(owners, ['profile-firebase-user-a']);
  } finally {
    if (previousEnv === undefined) {
      delete process.env.APP_ENV;
    } else {
      process.env.APP_ENV = previousEnv;
    }
  }
});