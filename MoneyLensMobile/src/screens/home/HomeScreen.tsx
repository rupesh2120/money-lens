import { ScrollView, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { colors } from '../../theme/colors';
import { PrimaryButton } from '../../components/PrimaryButton';

import { EmptyStateCard } from '../../components/EmptyStateCard';

type HomeScreenProps = {
  onAddAsset: () => void;
};

export function HomeScreen({ onAddAsset }: HomeScreenProps) {
  return (
    <SafeAreaView style={styles.screen}>
      <ScrollView contentContainerStyle={styles.content}>
        <Text accessibilityRole="header" style={styles.title}>
          Home
        </Text>

        <View style={styles.emptyState}>
          <EmptyStateCard
            title="Start with one asset or debt"
            description="Your financial overview will appear here when you add your first record."
          />
          <View style={styles.addButton}>
            <PrimaryButton label="Add asset" onPress={onAddAsset} />
          </View>
        </View>
      </ScrollView>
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
  emptyState: {
    marginTop: 24,
  },
  addButton: {
    marginTop: 16,
  },
});
