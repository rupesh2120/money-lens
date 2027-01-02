import {test} from 'node:test';
import assert from 'node:assert/strict';
import express from 'express';
import request from 'supertest';
import {createAssetsRouter} from '../routes/assets';

test('lists assets for the verified user, not a supplied user ID', async () => {
  const previousEnv = process.env.APP_ENV;
  process.env.APP_ENV = 'development';

  const requestedOwners: string[] = [];
  const app = express();

  app.use(
    '/api/v1',
    createAssetsRouter(
      async token => {
        if (token === 'token-a') return {uid: 'firebase-a'};
        throw new Error('Invalid token');
      },
      async firebaseUid => ({
        id: `profile-for-${firebaseUid}`,
        currency: 'INR',
      }),
      async userId => {
        requestedOwners.push(userId);

        return {
          items: [{id: 'asset-1', name: 'Example', type: 'Other'}],
          hasMore: false,
        };
      },
    ),
  );

  try {
    const missing = await request(app).get('/api/v1/assets');
    assert.equal(missing.status, 401);
    assert.equal(requestedOwners.length, 0);

    const response = await request(app)
      .get('/api/v1/assets?userId=someone-else')
      .set('Authorization', 'Bearer token-a');

    assert.equal(response.status, 200);
    assert.equal(requestedOwners[0], 'profile-for-firebase-a');
    assert.equal(response.body.items[0].name, 'Example');
  } finally {
    if (previousEnv === undefined) {
      delete process.env.APP_ENV;
    } else {
      process.env.APP_ENV = previousEnv;
    }
  }
});