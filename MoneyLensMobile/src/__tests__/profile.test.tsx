import React from 'react';
import Renderer, {act} from 'react-test-renderer';
import {ProfileScreen} from '../screens/profile/ProfileScreen';
import {PrimaryButton} from '../components/PrimaryButton';
import {signOutCurrentUser} from '../services/sessionService';

jest.mock(
  'react-native-safe-area-context',
  () => require('react-native-safe-area-context/jest/mock').default,
);

jest.mock('../services/sessionService', () => ({
  signOutCurrentUser: jest.fn(),
}));

test('signs out before returning to Welcome', async () => {
  const onSignedOut = jest.fn();
  jest.mocked(signOutCurrentUser).mockResolvedValueOnce();

  let screen!: Renderer.ReactTestRenderer;

  await act(async () => {
    screen = Renderer.create(<ProfileScreen onSignedOut={onSignedOut} />);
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