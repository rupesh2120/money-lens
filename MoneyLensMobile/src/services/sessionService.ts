import {
  getAuth,
  getIdToken,
  sendEmailVerification,
  signOut,
} from '@react-native-firebase/auth';
import {EmailVerificationRequired} from './authErrors';

export async function verifyBackendSession(
  {sendVerification = false}: {sendVerification?: boolean} = {},
): Promise<void> {
  if (!__DEV__) {
    throw new Error('Backend session URL is not configured for this build');
  }

  const user = getAuth().currentUser;

  if (!user) {
    throw new Error('No Firebase user is signed in');
  }

  // Refresh the token so it contains the latest verification status.
  const token = await getIdToken(user, true);

  const response = await fetch('http://127.0.0.1:3000/api/v1/session', {
    headers: {
      Authorization: `Bearer ${token}`,
    },
  });

  if (getAuth().currentUser?.uid !== user.uid) {
    throw new Error('Session changed during verification');
  }

  if (response.status === 403 && sendVerification) {
    const body = await response.json();
    if (body?.code === 'EMAIL_VERIFICATION_REQUIRED') {
      await sendEmailVerification(user);
      throw new EmailVerificationRequired();
    }
  }

  if (!response.ok) {
    throw new Error('Backend could not verify the session');
  }
}

export async function signOutCurrentUser(): Promise<void> {
  await signOut(getAuth());
}
