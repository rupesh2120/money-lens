import {
  getAuth,
  signInWithEmailAndPassword,
} from '@react-native-firebase/auth';
import {signInWithEmail} from '../services/authService';

jest.mock('@react-native-firebase/auth', () => ({
  getAuth: jest.fn(),
  signInWithEmailAndPassword: jest.fn(),
}));

test('passes the trimmed email and unchanged password to Firebase', async () => {
  const fakeAuth = {} as ReturnType<typeof getAuth>;

  jest.mocked(getAuth).mockReturnValue(fakeAuth);
  jest.mocked(signInWithEmailAndPassword).mockResolvedValue({} as never);

  await signInWithEmail('  learner@example.com  ', 'test-password');

  expect(signInWithEmailAndPassword).toHaveBeenCalledWith(
    fakeAuth,
    'learner@example.com',
    'test-password',
  );
});