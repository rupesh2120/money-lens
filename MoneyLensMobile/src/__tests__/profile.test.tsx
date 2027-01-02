import { fetchMyProfile } from '../services/profileService';
import React from 'react';
import Renderer, { act } from 'react-test-renderer';
import { ProfileScreen } from '../screens/profile/ProfileScreen';
import { PrimaryButton } from '../components/PrimaryButton';
import { signOutCurrentUser } from '../services/sessionService';

jest.mock(
  'react-native-safe-area-context',
  () => require('react-native-safe-area-context/jest/mock').default,
);

jest.mock('../services/sessionService', () => ({
  signOutCurrentUser: jest.fn(),
}));

jest.mock('../services/profileService', () => ({
  fetchMyProfile: jest.fn().mockResolvedValue(null),
}));

test('signs out before returning to Welcome', async () => {
  const onSignedOut = jest.fn();
  jest.mocked(signOutCurrentUser).mockResolvedValueOnce();

  let screen!: Renderer.ReactTestRenderer;

  await act(async () => {
    screen = Renderer.create(
      <ProfileScreen guest={false} onSignedOut={onSignedOut} />,
    );
  });

  try {
    await act(async () => {
      await screen.root.findByType(PrimaryButton).props.onPress();
    });

    expect(signOutCurrentUser).toHaveBeenCalledTimes(1);
    expect(onSignedOut).toHaveBeenCalledTimes(1);
  } finally {
    await act(async () => {
      screen.unmount();
    });
  }
});

test('guest mode never requests the saved Firebase profile', async () => {
  jest.mocked(fetchMyProfile).mockClear();
  let screen!: Renderer.ReactTestRenderer;
  await act(async () => {
    screen = Renderer.create(<ProfileScreen guest onSignedOut={jest.fn()} />);
  });
  try {
    expect(fetchMyProfile).not.toHaveBeenCalled();
    expect(JSON.stringify(screen.toJSON())).toContain('without signing in');
  } finally {
    await act(async () => {
      screen.unmount();
    });
  }
});
