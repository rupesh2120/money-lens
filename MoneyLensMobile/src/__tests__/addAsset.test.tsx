import { getAuth, onAuthStateChanged } from '@react-native-firebase/auth';
import { store } from '../store/store';
import { fetchProfile } from '../features/profile/profileSlice';
import { fetchWealth } from '../features/wealth/wealthSlice';
import { MainTabs } from '../navigation/MainTabs';
import React from 'react';
import Renderer, { act } from 'react-test-renderer';
import { WelcomeScreen } from '../screens/welcome/WelcomeScreen';
import { TextInput } from 'react-native';
import App from '../../App';
import { PrimaryButton } from '../components/PrimaryButton';
import { AssetTypeSelector } from '../screens/assets/AssetTypeSelector';
import { LabeledInput } from '../components/LabeledInput';

jest.mock('@react-native-firebase/auth', () => ({
  getAuth: jest.fn(() => ({ currentUser: null })),
  onAuthStateChanged: jest.fn(() => jest.fn()),
}));

jest.mock('../services/authService', () => ({
  signInWithEmail: jest.fn(),
}));

jest.mock('../services/sessionService', () => ({
  verifyBackendSession: jest.fn(),
  signOutCurrentUser: jest.fn(),
}));

jest.mock('../navigation/useInitialSession', () => ({
  useInitialSession: () => 'welcome',
}));

jest.mock(
  'react-native-safe-area-context',
  () => require('react-native-safe-area-context/jest/mock').default,
);

jest.mock('../services/emailAccountService', () => ({
  createEmailAccount: jest.fn(),
  sendPasswordReset: jest.fn(),
}));

jest.mock('../features/wealth/api/getAssets', () => ({
  getAssets: jest.fn().mockResolvedValue({
    items: [],
    hasMore: false,
  }),
}));

jest.mock('../features/profile/api/getProfile', () => ({
  getProfile: jest.fn().mockResolvedValue(null),
}));

test('opens Add asset from Home, validates on blur and clears hidden investment details', async () => {
  let app!: Renderer.ReactTestRenderer;
  await act(async () => {
    app = Renderer.create(<App />);
  });
  try {
    const root = app.root;
    await act(async () => root.findByType(WelcomeScreen).props.onSkip());
    expect(root.findByType(MainTabs).props.guest).toBe(true);
    const add = root
      .findAllByType(PrimaryButton)
      .find(p => p.props.label === 'Add asset');
    await act(async () => add!.props.onPress());
    const select = (type: string) =>
      act(() => {
        root.findByType(AssetTypeSelector).props.onSelect(type);
      });
    const invested = () =>
      root
        .findAllByType(LabeledInput)
        .find(input => input.props.label.startsWith('Invested'));
    expect(invested()).toBeUndefined();
    await select('Stocks');
    const input = () => invested()!.findByType(TextInput);
    await act(() => input().props.onChangeText('1.234'));
    expect(invested()!.props.errorText).toBeUndefined();
    await act(() => input().props.onBlur());
    expect(invested()!.props.errorText).toMatch(/decimal/);
    await act(() => input().props.onChangeText('1.23'));
    expect(invested()!.props.errorText).toBeUndefined();
    await select('Bank account');
    expect(invested()).toBeUndefined();
    await select('Stocks');
    expect(input().props.value).toBe('');
    await act(() => input().props.onChangeText('bad'));
    expect(invested()!.props.errorText).toBeUndefined();
  } finally {
    await act(() => app.unmount());
  }
});

test.each([null, { uid: 'second' }])(
  'clears private screens and ignores stale results when identity changes to %j',
  async next => {
    let notify!: (user: { uid: string } | null) => void;
    const auth = { currentUser: { uid: 'first' } as { uid: string } | null };
    jest.mocked(getAuth).mockReturnValue(auth as never);
    jest.mocked(onAuthStateChanged).mockImplementation((_auth, listener) => {
      notify = listener as typeof notify;
      return jest.fn();
    });
    let app!: Renderer.ReactTestRenderer;
    await act(async () => {
      app = Renderer.create(<App />);
    });
    try {
      const root = app.root;
      const delayedLogin = root.findByType(WelcomeScreen).props.onSignedIn;
      await act(async () => delayedLogin());
      expect(root.findByType(MainTabs).props.guest).toBe(false);
      await act(async () => {
        store.dispatch(fetchProfile.pending('profile', undefined));
        store.dispatch(
          fetchProfile.fulfilled({ currency: 'INR' }, 'profile', undefined),
        );
        store.dispatch(fetchWealth.pending('old', undefined));
        root.findByType(MainTabs).props.onAddAsset();
      });
      await act(async () => delayedLogin());
      expect(store.getState().profile.status).toBe('success');
      expect(root.findAllByType(AssetTypeSelector)).toHaveLength(1);
      await act(async () => {
        auth.currentUser = next;
        notify(next);
      });
      expect(root.findAllByType(WelcomeScreen)).toHaveLength(1);
      expect(root.findAllByType(AssetTypeSelector)).toHaveLength(0);
      expect(store.getState().profile.profile).toBeNull();
      store.dispatch(
        fetchWealth.fulfilled(
          { items: [{ id: '1', name: 'Old', type: 'Other' }], hasMore: false },
          'old',
          undefined,
        ),
      );
      expect(store.getState().wealth.items).toEqual([]);
    } finally {
      await act(async () => app.unmount());
    }
  },
);
