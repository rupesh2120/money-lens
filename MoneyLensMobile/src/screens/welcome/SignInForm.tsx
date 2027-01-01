import { useState } from 'react';
import { Pressable, StyleSheet, Text, TextInput, View } from 'react-native';
import { PrimaryButton } from '../../components/PrimaryButton';
import { colors } from '../../theme/colors';

import { useEmailSignIn } from './useEmailSignIn';

type SignInMethod = 'mobile' | 'email';

type SignInFormProps = {
  onSignedIn: () => void;
};

export function SignInForm({ onSignedIn }: SignInFormProps) {
  const [method, setMethod] = useState<SignInMethod>('mobile');
  const [mobile, setMobile] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  const { signIn, isLoading, error } = useEmailSignIn();
  const isMobile = method === 'mobile';
  const label = isMobile ? 'Mobile number' : 'Email address';

  async function handleContinue() {
  const success = await signIn(email, password);

  if (success) {
    setPassword('');
    onSignedIn();
  }
}

  return (
    <View style={styles.card}>
      <View accessibilityRole="tablist" style={styles.tabs}>
        {(['mobile', 'email'] as const).map(option => (
          <Pressable
            key={option}
            accessibilityRole="tab"
            accessibilityState={{ selected: method === option }}
            disabled={isLoading}
            onPress={() => {
              setMethod(option);
            }}
            style={[styles.tab, method === option && styles.activeTab]}
          >
            <Text style={styles.tabText}>
              {option === 'mobile' ? 'Mobile' : 'Email'}
            </Text>
          </Pressable>
        ))}
      </View>

      <Text style={styles.label}>{label}</Text>
      <TextInput
        accessibilityLabel={label}
        style={styles.input}
        placeholder={isMobile ? 'Enter mobile number' : 'Enter email address'}
        placeholderTextColor={colors.textMuted}
        keyboardType={isMobile ? 'phone-pad' : 'email-address'}
        autoCapitalize="none"
        autoCorrect={false}
        editable={!isLoading}
        value={isMobile ? mobile : email}
        onChangeText={isMobile ? setMobile : setEmail}
      />

      {!isMobile && (
        <>
          <Text style={styles.label}>Password</Text>
          <TextInput
            accessibilityLabel="Password"
            style={styles.input}
            placeholder="Enter password"
            placeholderTextColor={colors.textMuted}
            secureTextEntry
            autoCapitalize="none"
            autoCorrect={false}
            editable={!isLoading}
            value={password}
            onChangeText={setPassword}
          />
        </>
      )}

      <Text style={styles.hint}>
        {isMobile
          ? 'Mobile sign-in will be available later.'
          : 'Sign in with your email and password.'}
      </Text>

      <PrimaryButton
        label={isLoading ? 'Signing in...' : 'Continue'}
        disabled={isMobile || isLoading}
        onPress={handleContinue}
      />

      {!isMobile && error && (
        <Text style={styles.error} accessibilityLiveRegion="polite">
          {error}
        </Text>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: colors.surface,
    borderColor: colors.border,
    borderRadius: 16,
    borderWidth: 1,
    padding: 16,
  },
  tabs: {
    backgroundColor: colors.surfaceMuted,
    borderRadius: 12,
    flexDirection: 'row',
    padding: 4,
  },
  tab: {
    alignItems: 'center',
    borderRadius: 10,
    flex: 1,
    justifyContent: 'center',
    minHeight: 48,
  },
  activeTab: { backgroundColor: colors.surface },
  tabText: { color: colors.text, fontSize: 14, fontWeight: '600' },
  label: { color: colors.text, fontSize: 14, fontWeight: '600', marginTop: 20 },
  input: {
    backgroundColor: colors.surface,
    borderColor: colors.border,
    borderRadius: 12,
    borderWidth: 1,
    color: colors.text,
    fontSize: 16,
    marginTop: 8,
    minHeight: 52,
    paddingHorizontal: 16,
  },
  hint: {
    color: colors.textMuted,
    fontSize: 13,
    lineHeight: 19,
    marginVertical: 12,
  },
  availability: {
    color: colors.textMuted,
    fontSize: 13,
    marginTop: 8,
    textAlign: 'center',
  },
  error: {
    color: colors.error,
    fontSize: 13,
    marginTop: 8,
    textAlign: 'center',
  },
});
