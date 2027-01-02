import React from 'react';
import Renderer, {act} from 'react-test-renderer';
import {configureStore} from '@reduxjs/toolkit';
import {Provider} from 'react-redux';
import {ProfileScreen} from '../screens/profile/ProfileScreen';
import {PrimaryButton} from '../components/PrimaryButton';
import profileReducer from '../features/profile/profileSlice';
import {getProfile} from '../features/profile/api/getProfile';
import {signOutCurrentUser} from '../services/sessionService';

jest.mock(
  'react-native-safe-area-context',
  () => require('react-native-safe-area-context/jest/mock').default,
);

jest.mock('../services/sessionService', () => ({
  signOutCurrentUser: jest.fn(),
}));

jest.mock('../features/profile/api/getProfile', () => ({
  getProfile: jest.fn(),
}));

function createTestStore() {
  return configureStore({
    reducer: {profile: profileReducer},
  });
}

beforeEach(() => {
  jest.clearAllMocks();
});

test('signs out before returning to Welcome', async () => {
  const onSignedOut = jest.fn();
  const testStore = createTestStore();

  jest.mocked(getProfile).mockResolvedValue({currency: 'INR'});
  jest.mocked(signOutCurrentUser).mockResolvedValue();

  let screen!: Renderer.ReactTestRenderer;

  await act(async () => {
    screen = Renderer.create(
      <Provider store={testStore}>
        <ProfileScreen guest={false} onSignedOut={onSignedOut} />
      </Provider>,
    );
  });

  try {
    await act(async () => {
      await screen.root.findByType(PrimaryButton).props.onPress();
    });

    expect(signOutCurrentUser).toHaveBeenCalledTimes(1);
    expect(onSignedOut).toHaveBeenCalledTimes(1);
  } finally {
    await act(async () => screen.unmount());
  }
});

test('guest mode never requests the saved Firebase profile', async () => {
  const testStore = createTestStore();
  let screen!: Renderer.ReactTestRenderer;

  await act(async () => {
    screen = Renderer.create(
      <Provider store={testStore}>
        <ProfileScreen guest onSignedOut={jest.fn()} />
      </Provider>,
    );
  });

  try {
    expect(getProfile).not.toHaveBeenCalled();
    expect(JSON.stringify(screen.toJSON())).toContain('without signing in');
  } finally {
    await act(async () => screen.unmount());
  }
});