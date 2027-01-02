import profileReducer, {
  clearProfile,
  fetchProfile,
} from '../features/profile/profileSlice';

jest.mock('../features/profile/api/getProfile', () => ({
  getProfile: jest.fn(),
}));

test('clearing Profile prevents an old response from restoring it', () => {
  const loading = profileReducer(
    undefined,
    fetchProfile.pending('request-1', undefined),
  );

  const cleared = profileReducer(loading, clearProfile());

  const afterOldResponse = profileReducer(
    cleared,
    fetchProfile.fulfilled({currency: 'INR'}, 'request-1', undefined),
  );

  expect(afterOldResponse).toEqual(cleared);
  expect(afterOldResponse.profile).toBeNull();
});