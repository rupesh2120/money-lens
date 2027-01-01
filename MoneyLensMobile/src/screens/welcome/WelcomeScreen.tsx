import {
  ScrollView,
  StatusBar,
  StyleSheet,
  Text,
  View,
  Pressable,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { colors } from '../../theme/colors';
import { SignInForm } from './SignInForm';

type WelcomeScreenProps = {
  onSkip: () => void;
  onSignedIn: () => void;
};

export function WelcomeScreen({ onSkip, onSignedIn }: WelcomeScreenProps) {
  return (
    <SafeAreaView style={styles.screen}>
      <StatusBar barStyle="dark-content" />
      <ScrollView
        contentContainerStyle={styles.page}
        keyboardShouldPersistTaps="handled"
      >
        <View style={styles.brand}>
          <View
            style={styles.brandMark}
            accessibilityElementsHidden
            importantForAccessibility="no"
          >
            <Text style={styles.brandMarkText}>M</Text>
          </View>
          <Text style={styles.brandName}>Money Lens</Text>
          <Pressable
            accessibilityRole="button"
            onPress={onSkip}
            style={styles.skipButton}
          >
            <Text style={styles.skipText}>Skip setup</Text>
          </Pressable>
        </View>

        <View style={styles.content}>
          <Text accessibilityRole="header" style={styles.title}>
            A calm view of your money.
          </Text>
          <Text style={styles.description}>
            Track what you own, what you owe, and your financial goals at your
            own pace.
          </Text>
          <SignInForm onSignedIn={onSignedIn} />
          <Text style={styles.privacyNote}>
            Add investments manually. Optional connections are planned and may
            require your PAN and permission.
          </Text>
        </View>
        <Text style={styles.footer}>
          Optional setup questions can be skipped anytime.
        </Text>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  screen: { backgroundColor: colors.background, flex: 1 },
  page: { flexGrow: 1, paddingHorizontal: 24, paddingVertical: 20 },
  brand: { alignItems: 'center', flexDirection: 'row' },
  brandMark: {
    alignItems: 'center',
    backgroundColor: colors.primary,
    borderRadius: 10,
    height: 36,
    justifyContent: 'center',
    width: 36,
  },
  brandMarkText: { color: colors.surface, fontSize: 18, fontWeight: '700' },
  brandName: {
    color: colors.text,
    fontSize: 16,
    fontWeight: '700',
    marginLeft: 10,
  },
  content: { flex: 1, justifyContent: 'center', paddingVertical: 32 },
  title: {
    color: colors.text,
    fontSize: 30,
    fontWeight: '700',
    lineHeight: 37,
  },
  description: {
    color: colors.textMuted,
    fontSize: 15,
    lineHeight: 22,
    marginTop: 10,
    marginBottom: 24,
  },
  privacyNote: {
    color: colors.textMuted,
    fontSize: 13,
    lineHeight: 19,
    marginTop: 16,
  },
  footer: {
    color: colors.textMuted,
    fontSize: 12,
    lineHeight: 18,
    textAlign: 'center',
  },
  skipButton: {
    marginLeft: 'auto',
    minHeight: 48,
    justifyContent: 'center',
    paddingHorizontal: 8,
  },
  skipText: {
    color: colors.primary,
    fontSize: 14,
    fontWeight: '600',
  },
});
