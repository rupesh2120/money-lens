import {getAuth, getIdToken} from '@react-native-firebase/auth';
import {getDevelopmentApiClient} from '../../../api/client';

export type UserProfile = {
  currency: string;
};

export async function getProfile(
  signal: AbortSignal,
): Promise<UserProfile | null> {
  const auth = getAuth();
  const user = auth.currentUser;

  if (!user) return null;

  const token = await getIdToken(user);

  if (auth.currentUser?.uid !== user.uid) {
    throw new Error('Session changed');
  }

  const response = await getDevelopmentApiClient().get<unknown>('/me', {
    signal,
    headers: {
      Authorization: `Bearer ${token}`,
    },
  });

  if (auth.currentUser?.uid !== user.uid) {
    throw new Error('Session changed');
  }

  const data = response.data;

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