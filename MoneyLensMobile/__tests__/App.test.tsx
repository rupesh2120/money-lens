/**
 * @format
 */

import React from 'react';
import ReactTestRenderer from 'react-test-renderer';
import App from '../App';

  jest.mock('../src/services/authService', () => ({
  signInWithEmail: jest.fn(),
}));

jest.mock('../src/services/sessionService', () => ({
  verifyBackendSession: jest.fn(),
  signOutCurrentUser: jest.fn(),
}));

jest.mock('../src/navigation/useInitialSession', () => ({
  useInitialSession: () => 'welcome',
}));

test('renders correctly', async () => {
  await ReactTestRenderer.act(() => {
    ReactTestRenderer.create(<App />);
  });
});
