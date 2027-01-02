import React from 'react';
import Renderer, {act} from 'react-test-renderer';
import {Text} from 'react-native';
import {Provider} from 'react-redux';
import {configureStore} from '@reduxjs/toolkit';

import {AssetDetailsScreen} from '../screens/assets/AssetDetailsScreen';
import wealthReducer, {
  fetchWealth,
} from '../features/wealth/wealthSlice';

jest.mock(
  'react-native-safe-area-context',
  () => require('react-native-safe-area-context/jest/mock').default,
);

jest.mock('../features/wealth/api/getAssets', () => ({
  getAssets: jest.fn(),
}));

function createTestStore() {
  return configureStore({
    reducer: {
      wealth: wealthReducer,
    },
  });
}

function readText(screen: Renderer.ReactTestRenderer): string {
  return screen.root
    .findAllByType(Text)
    .map(node => node.props.children)
    .flat()
    .join(' ');
}

test('shows details for the selected asset from Redux', async () => {
  const store = createTestStore();

  store.dispatch(fetchWealth.pending('request-1', undefined));
  store.dispatch(
    fetchWealth.fulfilled(
      {
        items: [
          {
            id: 'asset-1',
            name: 'Example fund',
            type: 'Mutual fund',
            valuation: {
              amount: '125.50',
              date: '2026-01-01',
            },
          },
        ],
        hasMore: false,
      },
      'request-1',
      undefined,
    ),
  );

  let screen!: Renderer.ReactTestRenderer;

  await act(async () => {
    screen = Renderer.create(
      <Provider store={store}>
        <AssetDetailsScreen assetId="asset-1" />
      </Provider>,
    );
  });

  expect(readText(screen)).toContain('Example fund');
  expect(readText(screen)).toContain('Mutual fund');
  expect(readText(screen)).toContain('₹125.50');
  expect(readText(screen)).toContain('2026-01-01');

  await act(async () => screen.unmount());
});

test('shows a helpful message when the asset is unavailable', async () => {
  const store = createTestStore();
  let screen!: Renderer.ReactTestRenderer;

  await act(async () => {
    screen = Renderer.create(
      <Provider store={store}>
        <AssetDetailsScreen assetId="missing-asset" />
      </Provider>,
    );
  });

  expect(readText(screen)).toContain('Asset details are unavailable');

  await act(async () => screen.unmount());
});