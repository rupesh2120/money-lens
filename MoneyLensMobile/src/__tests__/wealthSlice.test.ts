import wealthReducer, {
  clearWealth,
  fetchWealth,
} from '../features/wealth/wealthSlice';

jest.mock('../features/wealth/api/getAssets', () => ({
  getAssets: jest.fn(),
}));

const response = {
  items: [{id: '1', name: 'Example asset', type: 'Other'}],
  hasMore: false,
};

test('stores a successful response in Redux', () => {
  const loading = wealthReducer(
    undefined,
    fetchWealth.pending('request-1', undefined),
  );

  const loaded = wealthReducer(
    loading,
    fetchWealth.fulfilled(response, 'request-1', undefined),
  );

  expect(loaded.status).toBe('success');
  expect(loaded.items).toEqual(response.items);
});

test('does not restore old data after the state is cleared', () => {
  const loading = wealthReducer(
    undefined,
    fetchWealth.pending('request-1', undefined),
  );

  const cleared = wealthReducer(loading, clearWealth());

  const afterOldResponse = wealthReducer(
    cleared,
    fetchWealth.fulfilled(response, 'request-1', undefined),
  );

  expect(afterOldResponse).toEqual(cleared);
  expect(afterOldResponse.items).toEqual([]);
});