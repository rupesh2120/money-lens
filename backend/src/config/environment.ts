type AppEnvironment = 'development' | 'staging' | 'production';

export function getEnvironment() {
  const appEnv = process.env.APP_ENV;
  const mongoUri = process.env.MONGODB_URI;

  if (
    appEnv !== 'development' &&
    appEnv !== 'staging' &&
    appEnv !== 'production'
  ) {
    throw new Error('APP_ENV must be development, staging, or production');
  }

  if (!mongoUri) {
    throw new Error('MONGODB_URI is missing');
  }

  return {
    appEnv: appEnv as AppEnvironment,
    mongoUri,
  };
}