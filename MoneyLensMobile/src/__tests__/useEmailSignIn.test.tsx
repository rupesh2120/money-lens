import React from 'react';
import Renderer, {act} from 'react-test-renderer';
import {useEmailSignIn} from '../screens/welcome/useEmailSignIn';
import {signInWithEmail} from '../services/authService';
import {
  signOutCurrentUser,
  verifyBackendSession,
} from '../services/sessionService';

import {EmailVerificationRequired} from '../services/authErrors';

jest.mock('../services/authService', () => ({
  signInWithEmail: jest.fn(),
}));

jest.mock('../services/sessionService', () => ({
  verifyBackendSession: jest.fn(),
  signOutCurrentUser: jest.fn(),
}));

test('continues only after Firebase and backend verification succeed', async () => {
  let hook!: ReturnType<typeof useEmailSignIn>;
  let screen!: Renderer.ReactTestRenderer;

  function TestComponent() {
    hook = useEmailSignIn();
    return null;
  }

  await act(async () => {
    screen = Renderer.create(<TestComponent />);
  });

  try {
    await act(async () => {
      expect(await hook.signIn('', '')).toBe(false);
    });

    expect(signInWithEmail).not.toHaveBeenCalled();

    jest.mocked(signInWithEmail).mockResolvedValue({} as never);
    jest.mocked(verifyBackendSession).mockRejectedValueOnce(
      new Error('Backend unavailable'),
    );
    jest.mocked(signOutCurrentUser).mockResolvedValue();

    await act(async () => {
      expect(
        await hook.signIn('learner@example.com', 'password'),
      ).toBe(false);
    });

    expect(signOutCurrentUser).toHaveBeenCalled();
    expect(hook.error).toBe(
      'Unable to sign in. Check your details and connection.',
    );

    jest.mocked(verifyBackendSession).mockResolvedValueOnce();

    await act(async () => {
      expect(
        await hook.signIn('learner@example.com', 'password'),
      ).toBe(true);
    });

    expect(hook.error).toBeNull();
    expect(hook.isLoading).toBe(false);
  } finally {
    await act(async () => {
      screen.unmount();
    });
  }
});

test('asks the user to verify their email before continuing', async () => {
  jest.clearAllMocks();
  
  let hook!: ReturnType<typeof useEmailSignIn>;
  let screen!: Renderer.ReactTestRenderer;

  function TestComponent() {
    hook = useEmailSignIn();
    return null;
  }

  jest.mocked(signInWithEmail).mockResolvedValue({} as never);
  jest.mocked(verifyBackendSession).mockRejectedValueOnce(
    new EmailVerificationRequired(),
  );
  jest.mocked(signOutCurrentUser).mockResolvedValue();

  await act(async () => {
    screen = Renderer.create(<TestComponent />);
  });

  try {
    await act(async () => {
      expect(
        await hook.signIn('learner@example.com', 'password'),
      ).toBe(false);
    });

    expect(hook.error).toBe(
      'Check your email for a verification link, then sign in again.',
    );
    expect(signOutCurrentUser).toHaveBeenCalled();
  } finally {
    await act(async () => {
      screen.unmount();
    });
  }
});