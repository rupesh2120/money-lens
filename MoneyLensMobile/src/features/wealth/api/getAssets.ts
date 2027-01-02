import {getAuth, getIdToken} from '@react-native-firebase/auth';
import {getDevelopmentApiClient} from '../../../api/client';
import type {AssetItem, AssetList} from '../types';

function isAssetItem(value: unknown): value is AssetItem {
  if (typeof value !== 'object' || value === null) return false;

  const item = value as Record<string, unknown>;

  return (
    typeof item.id === 'string' &&
    typeof item.name === 'string' &&
    typeof item.type === 'string'
  );
}

export async function getAssets(
  signal: AbortSignal,
): Promise<AssetList | null> {
  const auth = getAuth();
  const user = auth.currentUser;

  if (!user) return null;

  const token = await getIdToken(user);

  if (auth.currentUser?.uid !== user.uid) {
    throw new Error('Session changed');
  }

  const response = await getDevelopmentApiClient().get<unknown>('/assets', {
    signal,
    headers: {
      Authorization: `Bearer ${token}`,
    },
  });

  if (auth.currentUser?.uid !== user.uid) {
    throw new Error('Session changed');
  }

  const data = response.data;

  if (typeof data !== 'object' || data === null) {
    throw new Error('Invalid asset response');
  }

  const result = data as Record<string, unknown>;

  if (
    !Array.isArray(result.items) ||
    !result.items.every(isAssetItem) ||
    typeof result.hasMore !== 'boolean'
  ) {
    throw new Error('Invalid asset response');
  }

  return {
    items: result.items,
    hasMore: result.hasMore,
  };
}