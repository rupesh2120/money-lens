import { useEffect, useState } from 'react';
import { StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { PrimaryButton } from '../../components/PrimaryButton';
import { signOutCurrentUser } from '../../services/sessionService';
import { colors } from '../../theme/colors';

import {
  clearProfile,
  fetchProfile,
} from '../../features/profile/profileSlice';
import { useAppDispatch, useAppSelector } from '../../store/hooks';

type ProfileScreenProps = {
  guest: boolean;
  onSignedOut: () => void;
};

export function ProfileScreen({ guest, onSignedOut }: ProfileScreenProps) {
  const dispatch = useAppDispatch();
  const { profile, status } = useAppSelector(state => state.profile);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (guest) {
      dispatch(clearProfile());
      return;
    }

    const request = dispatch(fetchProfile());

    return () => {
      request.abort();
    };
  }, [dispatch, guest]);

  let profileText = 'Loading profile...';

  if (guest || status === 'guest') {
    profileText = 'You are using the app without signing in.';
  } else if (status === 'error') {
    profileText = 'Unable to load your profile.';
  } else if (status === 'success' && profile) {
    profileText = `Signed in · Currency: ${profile.currency}`;
  }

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
          {profileText}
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
