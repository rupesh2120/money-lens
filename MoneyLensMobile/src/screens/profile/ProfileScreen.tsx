import { useEffect, useState } from 'react';
import { StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { PrimaryButton } from '../../components/PrimaryButton';
import { fetchMyProfile } from '../../services/profileService';
import { signOutCurrentUser } from '../../services/sessionService';
import { colors } from '../../theme/colors';

type ProfileScreenProps = {
  guest: boolean;
  onSignedOut: () => void;
};

export function ProfileScreen({ guest, onSignedOut }: ProfileScreenProps) {
  const [profileText, setProfileText] = useState('Loading profile...');
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (guest) return;
    let active = true;

    fetchMyProfile()
      .then(profile => {
        if (!active) return;

        setProfileText(
          profile
            ? `Signed in · Currency: ${profile.currency}`
            : 'You are using the app without signing in.',
        );
      })
      .catch(() => {
        if (active) setProfileText('Unable to load your profile.');
      });

    return () => {
      active = false;
    };
  }, [guest]);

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

        <Text style={styles.description} accessibilityLiveRegion="polite">
          {guest ? 'You are using the app without signing in.' : profileText}
        </Text>

        <PrimaryButton
          label={
            isLoading
              ? 'Signing out...'
              : guest
              ? 'Return to Welcome'
              : 'Sign out'
          }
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
