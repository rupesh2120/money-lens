import {test} from 'node:test';
import assert from 'node:assert/strict';
import {getEnvironment} from '../config/environment';

test('environment configuration accepts valid settings', () => {
  const previousEnv = process.env.APP_ENV;
  const previousUri = process.env.MONGODB_URI;

  try {
    process.env.APP_ENV = 'development';
    process.env.MONGODB_URI = 'mongodb://example.invalid/moneylens_dev';

    const config = getEnvironment();

    assert.equal(config.appEnv, 'development');
    assert.equal(config.mongoUri, 'mongodb://example.invalid/moneylens_dev');
  } finally {
    restoreEnvironment(previousEnv, previousUri);
  }
});

test('environment configuration rejects an invalid environment', () => {
  const previousEnv = process.env.APP_ENV;
  const previousUri = process.env.MONGODB_URI;

  try {
    process.env.APP_ENV = 'testing';
    process.env.MONGODB_URI = 'mongodb://example.invalid/moneylens_dev';

    assert.throws(
      () => getEnvironment(),
      /APP_ENV must be development, staging, or production/,
    );
  } finally {
    restoreEnvironment(previousEnv, previousUri);
  }
});

test('environment configuration requires a MongoDB URI', () => {
  const previousEnv = process.env.APP_ENV;
  const previousUri = process.env.MONGODB_URI;

  try {
    process.env.APP_ENV = 'development';
    delete process.env.MONGODB_URI;

    assert.throws(() => getEnvironment(), /MONGODB_URI is missing/);
  } finally {
    restoreEnvironment(previousEnv, previousUri);
  }
});

function restoreEnvironment(
  appEnv: string | undefined,
  mongoUri: string | undefined,
) {
  if (appEnv === undefined) {
    delete process.env.APP_ENV;
  } else {
    process.env.APP_ENV = appEnv;
  }

  if (mongoUri === undefined) {
    delete process.env.MONGODB_URI;
  } else {
    process.env.MONGODB_URI = mongoUri;
  }
}