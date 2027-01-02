/**
 * @format
 */

import React from 'react';
import ReactTestRenderer from 'react-test-renderer';
import App from '../App';

jest.mock('@react-native-firebase/auth', () => ({
  getAuth: jest.fn(() => ({ currentUser: null })),
  onAuthStateChanged: jest.fn(() => jest.fn()),
}));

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

jest.mock('../src/services/emailAccountService', () => ({
  createEmailAccount: jest.fn(),
  sendPasswordReset: jest.fn(),
}));

jest.mock('../src/features/wealth/api/getAssets', () => ({
  getAssets: jest.fn().mockResolvedValue({
    items: [],
    hasMore: false,
  }),
}));

jest.mock('../src/features/profile/api/getProfile', () => ({
  getProfile: jest.fn().mockResolvedValue(null),
}));

test('renders correctly', async () => {
  await ReactTestRenderer.act(() => {
    ReactTestRenderer.create(<App />);
  });
});
