import { getAuth, sendEmailVerification } from '@react-native-firebase/auth';
import { verifyBackendSession } from '../services/sessionService';
import { EmailVerificationRequired } from '../services/authErrors';

jest.mock('@react-native-firebase/auth', () => ({
  getAuth: jest.fn(),
  getIdToken: jest.fn().mockResolvedValue('test-token'),
  sendEmailVerification: jest.fn(),
}));

const user = { uid: 'test-user' };
const originalFetch = globalThis.fetch;
beforeEach(() => {
  jest.clearAllMocks();
  jest.mocked(getAuth).mockReturnValue({ currentUser: user } as never);
  globalThis.fetch = jest
    .fn()
    .mockResolvedValue({
      ok: false,
      status: 403,
      json: async () => ({ code: 'EMAIL_VERIFICATION_REQUIRED' }),
    });
});
afterEach(() => {
  globalThis.fetch = originalFetch;
});

test('interactive verification sends one email when required by the server', async () => {
  await expect(
    verifyBackendSession({ sendVerification: true }),
  ).rejects.toBeInstanceOf(EmailVerificationRequired);
  expect(sendEmailVerification).toHaveBeenCalledWith(user);
  expect(sendEmailVerification).toHaveBeenCalledTimes(1);
});

test('restoring a session does not send email', async () => {
  await expect(verifyBackendSession()).rejects.toThrow();
  expect(sendEmailVerification).not.toHaveBeenCalled();
});

test('an accepted development session does not trigger verification', async () => {
  globalThis.fetch = jest.fn().mockResolvedValue({ ok: true, status: 200 });
  await verifyBackendSession({ sendVerification: true });
  expect(sendEmailVerification).not.toHaveBeenCalled();
});
