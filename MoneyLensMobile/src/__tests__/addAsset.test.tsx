import { MainTabs } from '../navigation/MainTabs';
import React from 'react';
import Renderer, { act } from 'react-test-renderer';
import { WelcomeScreen } from '../screens/welcome/WelcomeScreen';
import { TextInput } from 'react-native';
import App from '../../App';
import { PrimaryButton } from '../components/PrimaryButton';
import { AssetTypeSelector } from '../screens/assets/AssetTypeSelector';
import { LabeledInput } from '../components/LabeledInput';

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

jest.mock('../services/profileService', () => ({
  fetchMyProfile: jest.fn().mockResolvedValue(null),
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
