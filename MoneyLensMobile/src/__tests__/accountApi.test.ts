import {getAuth, getIdToken} from '@react-native-firebase/auth';
import {getDevelopmentApiClient} from '../api/client';
import {getAssets} from '../features/wealth/api/getAssets';
import {getProfile} from '../features/profile/api/getProfile';

jest.mock('@react-native-firebase/auth', () => ({
  getAuth: jest.fn(),
  getIdToken: jest.fn(),
}));

jest.mock('../api/client', () => ({
  getDevelopmentApiClient: jest.fn(),
}));

type FakeUser = {uid: string};

let fakeAuth: {currentUser: FakeUser | null};
const fakeGet = jest.fn();

beforeEach(() => {
  jest.clearAllMocks();

  fakeAuth = {currentUser: {uid: 'user-a'}};

  jest.mocked(getAuth).mockReturnValue(fakeAuth as never);
  jest.mocked(getIdToken).mockResolvedValue('test-token');
  jest.mocked(getDevelopmentApiClient).mockReturnValue({
    get: fakeGet,
  } as never);
});

test('does not call the backend without a signed-in user', async () => {
  fakeAuth.currentUser = null;
  const signal = new AbortController().signal;

  expect(await getAssets(signal)).toBeNull();
  expect(await getProfile(signal)).toBeNull();
  expect(fakeGet).not.toHaveBeenCalled();
});

test('loads assets and profile through their Axios endpoints', async () => {
  fakeGet
    .mockResolvedValueOnce({
      data: {
        items: [{id: 'asset-1', name: 'Example', type: 'Other'}],
        hasMore: false,
      },
    })
    .mockResolvedValueOnce({
      data: {currency: 'INR'},
    });

  const signal = new AbortController().signal;

  const assets = await getAssets(signal);
  const profile = await getProfile(signal);

  expect(assets?.items[0].name).toBe('Example');
  expect(profile?.currency).toBe('INR');

  expect(fakeGet).toHaveBeenCalledWith(
    '/assets',
    expect.objectContaining({
      headers: {Authorization: 'Bearer test-token'},
    }),
  );

  expect(fakeGet).toHaveBeenCalledWith(
    '/me',
    expect.objectContaining({
      headers: {Authorization: 'Bearer test-token'},
    }),
  );
});

test('rejects an asset response if the user changes during the request', async () => {
  fakeGet.mockImplementationOnce(async () => {
    fakeAuth.currentUser = {uid: 'user-b'};

    return {
      data: {
        items: [{id: 'asset-1', name: 'Old user asset', type: 'Other'}],
        hasMore: false,
      },
    };
  });

  await expect(
    getAssets(new AbortController().signal),
  ).rejects.toThrow('Session changed');
});