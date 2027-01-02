import {getAuth, getIdToken} from '@react-native-firebase/auth';

type UserProfile = {
  currency: string;
};

export async function fetchMyProfile(): Promise<UserProfile | null> {
  if (!__DEV__) {
    throw new Error('Profile URL is not configured for this build');
  }

  const user = getAuth().currentUser;

  // Skip setup is still available for the prototype.
  if (!user) return null;

  const token = await getIdToken(user);

  const response = await fetch('http://127.0.0.1:3000/api/v1/me', {
    headers: {
      Authorization: `Bearer ${token}`,
    },
  });

  if (!response.ok) {
    throw new Error('Could not load profile');
  }

  const data: unknown = await response.json();

  if (
    typeof data !== 'object' ||
    data === null ||
    !('currency' in data) ||
    typeof data.currency !== 'string'
  ) {
    throw new Error('Invalid profile response');
  }

  return {currency: data.currency};
}