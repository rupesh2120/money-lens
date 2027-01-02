import {test} from 'node:test';
import assert from 'node:assert/strict';
import express from 'express';
import request from 'supertest';
import {createProfileRouter} from '../routes/profile';

test('profile route uses only the identity from the verified token', async () => {
  const previousEnv = process.env.APP_ENV;
  process.env.APP_ENV = 'development';

  const requestedUids: string[] = [];
  const app = express();

  app.use(
    '/api/v1',
    createProfileRouter(
      async token => {
        if (token === 'token-a') return {uid: 'user-a'};
        if (token === 'token-b') return {uid: 'user-b'};
        throw new Error('Invalid token');
      },
      async uid => {
        requestedUids.push(uid);
        return {id: `profile-for-${uid}`, currency: 'INR'};
      },
    ),
  );

  try {
    const missing = await request(app).get('/api/v1/me');
    assert.equal(missing.status, 401);
    assert.equal(requestedUids.length, 0);

    const userA = await request(app)
      .get('/api/v1/me?userId=user-b')
      .set('Authorization', 'Bearer token-a');

    assert.equal(userA.status, 200);
    assert.equal(userA.body.id, 'profile-for-user-a');
    assert.equal(requestedUids[0], 'user-a');

    const userB = await request(app)
      .get('/api/v1/me')
      .set('Authorization', 'Bearer token-b');

    assert.equal(userB.status, 200);
    assert.equal(userB.body.id, 'profile-for-user-b');
    assert.equal(requestedUids[1], 'user-b');
  } finally {
    if (previousEnv === undefined) {
      delete process.env.APP_ENV;
    } else {
      process.env.APP_ENV = previousEnv;
    }
  }
});