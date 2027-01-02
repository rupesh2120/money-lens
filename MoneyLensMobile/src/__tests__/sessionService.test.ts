import {getAuth, sendEmailVerification} from '@react-native-firebase/auth';
import {getSession} from '../features/auth/api/getSession';
import {verifyBackendSession} from '../services/sessionService';
import {EmailVerificationRequired} from '../services/authErrors';

jest.mock('@react-native-firebase/auth', () => ({
  getAuth: jest.fn(),
  getIdToken: jest.fn().mockResolvedValue('test-token'),
  sendEmailVerification: jest.fn(),
}));

jest.mock('../features/auth/api/getSession', () => ({
  getSession: jest.fn(),
}));

const user = {uid: 'test-user'};

beforeEach(() => {
  jest.clearAllMocks();

  jest.mocked(getAuth).mockReturnValue({currentUser: user} as never);
  jest.mocked(getSession).mockResolvedValue({
    status: 403,
    code: 'EMAIL_VERIFICATION_REQUIRED',
  });
});

test('interactive verification sends one email when required', async () => {
  await expect(
    verifyBackendSession({sendVerification: true}),
  ).rejects.toBeInstanceOf(EmailVerificationRequired);

  expect(sendEmailVerification).toHaveBeenCalledTimes(1);
});

test('restoring a session does not send an email', async () => {
  await expect(verifyBackendSession()).rejects.toThrow();
  expect(sendEmailVerification).not.toHaveBeenCalled();
});

test('an accepted development session does not send an email', async () => {
  jest.mocked(getSession).mockResolvedValueOnce({
    status: 200,
    code: undefined,
  });

  await verifyBackendSession({sendVerification: true});

  expect(sendEmailVerification).not.toHaveBeenCalled();
});