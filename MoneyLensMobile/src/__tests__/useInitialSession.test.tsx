import React from 'react';
import Renderer, {act} from 'react-test-renderer';
import {
  getAuth,
  onAuthStateChanged,
} from '@react-native-firebase/auth';
import {useInitialSession} from '../navigation/useInitialSession';
import {verifyBackendSession} from '../services/sessionService';

jest.mock('@react-native-firebase/auth', () => ({
  getAuth: jest.fn(),
  onAuthStateChanged: jest.fn(),
}));

jest.mock('../services/sessionService', () => ({
  verifyBackendSession: jest.fn(),
}));

type FakeUser = {uid: string};

let notifyAuth: (user: FakeUser | null) => void;
let fakeAuth: {currentUser: FakeUser | null};
let screen: Renderer.ReactTestRenderer;
let result: ReturnType<typeof useInitialSession>;

function TestComponent() {
  result = useInitialSession();
  return null;
}

beforeEach(async () => {
  jest.clearAllMocks();

  fakeAuth = {currentUser: null};
  jest.mocked(getAuth).mockReturnValue(fakeAuth as never);

  jest.mocked(onAuthStateChanged).mockImplementation((_auth, listener) => {
    notifyAuth = listener as unknown as typeof notifyAuth;
    return jest.fn();
  });

  await act(async () => {
    screen = Renderer.create(<TestComponent />);
  });
});

afterEach(async () => {
  await act(async () => {
    screen.unmount();
  });
});

test('opens Welcome when Firebase has no saved user', async () => {
  expect(result).toBe('loading');

  await act(async () => {
    notifyAuth(null);
  });

  expect(result).toBe('welcome');
  expect(verifyBackendSession).not.toHaveBeenCalled();
});

test('opens Home after the backend verifies a saved user', async () => {
  const user = {uid: 'test-user'};
  fakeAuth.currentUser = user;
  jest.mocked(verifyBackendSession).mockResolvedValueOnce();

  await act(async () => {
    notifyAuth(user);
  });

  expect(verifyBackendSession).toHaveBeenCalledTimes(1);
  expect(result).toEqual({uid: user.uid});
});

test('opens Welcome when backend verification fails', async () => {
  const user = {uid: 'test-user'};
  fakeAuth.currentUser = user;
  jest.mocked(verifyBackendSession).mockRejectedValueOnce(
    new Error('Backend unavailable'),
  );

  await act(async () => {
    notifyAuth(user);
  });

  expect(result).toBe('welcome');
});

test('ignores an old verification after the user signs out', async () => {
  const user = {uid: 'test-user'};
  fakeAuth.currentUser = user;

  let finishVerification!: () => void;
  jest.mocked(verifyBackendSession).mockImplementationOnce(
    () =>
      new Promise<void>(resolve => {
        finishVerification = resolve;
      }),
  );

  await act(async () => {
    notifyAuth(user);
  });

  await act(async () => {
    fakeAuth.currentUser = null;
    notifyAuth(null);
  });

  await act(async () => {
    finishVerification();
  });

  expect(result).toBe('welcome');
});