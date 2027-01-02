import {getAuth, getIdToken} from '@react-native-firebase/auth';
import {getDevelopmentApiClient} from '../../../api/client';
import type {CreateAssetRequest} from '../createAssetRequest';

export async function createAsset(
  request: CreateAssetRequest,
  key: string,
  expectedUid: string,
): Promise<void> {
  const auth = getAuth();
  const user = auth.currentUser;

  if (!user || user.uid !== expectedUid) {
    throw new Error('Session changed');
  }

  const token = await getIdToken(user);

  if (auth.currentUser?.uid !== expectedUid) {
    throw new Error('Session changed');
  }

  await getDevelopmentApiClient().post('/assets', request, {
    headers: {
      Authorization: `Bearer ${token}`,
      'Idempotency-Key': key,
    },
  });

  if (auth.currentUser?.uid !== expectedUid) {
    throw new Error('Session changed');
  }
}