import {configureStore} from '@reduxjs/toolkit';
import wealthReducer, {
  fetchWealth,
} from '../features/wealth/wealthSlice';
import profileReducer, {
  fetchProfile,
} from '../features/profile/profileSlice';
import {clearUserData} from '../store/clearUserData';

jest.mock('../features/wealth/api/getAssets', () => ({
  getAssets: jest.fn(),
}));

jest.mock('../features/profile/api/getProfile', () => ({
  getProfile: jest.fn(),
}));

function createTestStore() {
  return configureStore({
    reducer: {
      wealth: wealthReducer,
      profile: profileReducer,
    },
  });
}

test('clears both Wealth and Profile with one action', () => {
  const store = createTestStore();

  store.dispatch(fetchWealth.pending('wealth-1', undefined));
  store.dispatch(
    fetchWealth.fulfilled(
      {
        items: [{id: '1', name: 'Example asset', type: 'Other'}],
        hasMore: false,
      },
      'wealth-1',
      undefined,
    ),
  );

  store.dispatch(fetchProfile.pending('profile-1', undefined));
  store.dispatch(
    fetchProfile.fulfilled({currency: 'INR'}, 'profile-1', undefined),
  );

  store.dispatch(clearUserData());

  expect(store.getState().wealth.items).toEqual([]);
  expect(store.getState().profile.profile).toBeNull();
});

test('old responses cannot restore data after clearing', () => {
  const store = createTestStore();

  store.dispatch(fetchWealth.pending('wealth-1', undefined));
  store.dispatch(fetchProfile.pending('profile-1', undefined));

  store.dispatch(clearUserData());

  store.dispatch(
    fetchWealth.fulfilled(
      {
        items: [{id: '1', name: 'Old asset', type: 'Other'}],
        hasMore: false,
      },
      'wealth-1',
      undefined,
    ),
  );

  store.dispatch(
    fetchProfile.fulfilled({currency: 'INR'}, 'profile-1', undefined),
  );

  expect(store.getState().wealth.items).toEqual([]);
  expect(store.getState().profile.profile).toBeNull();
});