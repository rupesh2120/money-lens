import {
  getAuth,
  getIdToken,
  sendEmailVerification,
  signOut,
} from '@react-native-firebase/auth';
import {EmailVerificationRequired} from './authErrors';

export async function verifyBackendSession(): Promise<void> {
  if (!__DEV__) {
    throw new Error('Backend session URL is not configured for this build');
  }

  const user = getAuth().currentUser;

  if (!user) {
    throw new Error('No Firebase user is signed in');
  }

  // TODO: Remove this development-only bypass before release.
  if (!__DEV__ && !user.emailVerified) {
    await sendEmailVerification(user);
    throw new EmailVerificationRequired();
  }

  // Refresh the token so it contains the latest verification status.
  const token = await getIdToken(user, true);

  const response = await fetch('http://127.0.0.1:3000/api/v1/session', {
    headers: {
      Authorization: `Bearer ${token}`,
    },
  });

  if (!response.ok) {
    throw new Error('Backend could not verify the session');
  }
}

export async function signOutCurrentUser(): Promise<void> {
  await signOut(getAuth());
}
