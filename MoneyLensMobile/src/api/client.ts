import axios from 'axios';

const developmentClient = axios.create({
  baseURL: 'http://127.0.0.1:3000/api/v1',
  timeout: 10000,
});

export function getDevelopmentApiClient() {
  if (!__DEV__) {
    throw new Error('API client is not configured for this build');
  }

  return developmentClient;
}