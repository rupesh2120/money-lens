import {getAuth, getIdToken, signOut} from '@react-native-firebase/auth';

export async function verifyBackendSession(): Promise<void> {
  if (!__DEV__) {
    throw new Error('Backend session URL is not configured for this build');
  }

  const user = getAuth().currentUser;

  if (!user) {
    throw new Error('No Firebase user is signed in');
  }

  const token = await getIdToken(user);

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