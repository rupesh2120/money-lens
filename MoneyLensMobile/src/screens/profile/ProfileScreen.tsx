import {useState} from 'react';
import {StyleSheet, Text, View} from 'react-native';
import {SafeAreaView} from 'react-native-safe-area-context';
import {PrimaryButton} from '../../components/PrimaryButton';
import {signOutCurrentUser} from '../../services/sessionService';
import {colors} from '../../theme/colors';

type ProfileScreenProps = {
  onSignedOut: () => void;
};

export function ProfileScreen({onSignedOut}: ProfileScreenProps) {
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  async function handleSignOut() {
    setError(null);
    setIsLoading(true);

    try {
      await signOutCurrentUser();
      onSignedOut();
    } catch {
      setError('Unable to sign out. Please try again.');
      setIsLoading(false);
    }
  }

  return (
    <SafeAreaView style={styles.screen}>
      <View style={styles.content}>
        <Text accessibilityRole="header" style={styles.title}>
          Profile
        </Text>

        <Text style={styles.description}>
          Manage your Money Lens session.
        </Text>

        <PrimaryButton
          label={isLoading ? 'Signing out...' : 'Sign out'}
          disabled={isLoading}
          onPress={handleSignOut}
        />

        {error && (
          <Text style={styles.error} accessibilityLiveRegion="polite">
            {error}
          </Text>
        )}
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  screen: {
    flex: 1,
    backgroundColor: colors.background,
  },
  content: {
    padding: 24,
  },
  title: {
    color: colors.text,
    fontSize: 28,
    fontWeight: '700',
  },
  description: {
    color: colors.textMuted,
    fontSize: 16,
    marginTop: 12,
    marginBottom: 24,
  },
  error: {
    color: colors.error,
    fontSize: 13,
    marginTop: 12,
  },
});