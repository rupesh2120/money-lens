import React from 'react';
import Renderer, { act } from 'react-test-renderer';
import { TextInput } from 'react-native';
import { SignInForm } from '../screens/welcome/SignInForm';
import { PrimaryButton } from '../components/PrimaryButton';

jest.mock('../services/authService', () => ({
  signInWithEmail: jest.fn().mockRejectedValue(new Error('failed')),
}));
jest.mock('../services/emailAccountService', () => ({
  sendPasswordReset: jest.fn().mockResolvedValue(undefined),
}));
jest.mock('../services/sessionService', () => ({}));

test('a successful reset clears an earlier login error', async () => {
  let screen!: Renderer.ReactTestRenderer;
  await act(async () => {
    screen = Renderer.create(<SignInForm onSignedIn={jest.fn()} />);
  });
  try {
    const root = screen.root;
    const press = (text: string) =>
      act(async () => {
        const button = root.findAll(
          node =>
            node.props.onPress && node.props.children?.props?.children === text,
        )[0];
        await button.props.onPress();
      });
    await press('Email');
    await act(async () => {
      const [email, password] = root.findAllByType(TextInput);
      email.props.onChangeText('test@example.com');
      password.props.onChangeText('wrong');
    });
    await act(async () => root.findByType(PrimaryButton).props.onPress());
    expect(JSON.stringify(screen.toJSON())).toContain('Unable to sign in');
    await press('Forgot password?');
    expect(JSON.stringify(screen.toJSON())).toContain(
      'a reset link will be sent',
    );
    expect(JSON.stringify(screen.toJSON())).not.toContain('Unable to sign in');
  } finally {
    await act(async () => {
      screen.unmount();
    });
  }
});
