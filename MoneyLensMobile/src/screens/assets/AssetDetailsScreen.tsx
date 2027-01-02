import { StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useAppSelector } from '../../store/hooks';
import { colors } from '../../theme/colors';
import { formatInrAmount } from '../../utils/formatInrAmount';

type AssetDetailsScreenProps = {
  assetId: string;
};

export function AssetDetailsScreen({ assetId }: AssetDetailsScreenProps) {
  const asset = useAppSelector(state =>
    state.wealth.items.find(item => item.id === assetId),
  );

  if (!asset) {
    return (
      <SafeAreaView style={styles.screen}>
        <Text style={styles.message}>
          Asset details are unavailable. Go back to Wealth and try again.
        </Text>
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView style={styles.screen}>
      <View style={styles.card}>
        <Text style={styles.name}>{asset.name}</Text>
        <Text style={styles.type}>{asset.type}</Text>

        <View style={styles.divider} />

        <Text style={styles.label}>Current value</Text>
        <Text style={styles.amount}>
          {asset.valuation
            ? formatInrAmount(asset.valuation.amount)
            : 'Value unavailable'}
        </Text>

        {asset.valuation && (
          <Text style={styles.date}>Value date: {asset.valuation.date}</Text>
        )}
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  screen: {
    flex: 1,
    backgroundColor: colors.background,
    padding: 24,
  },
  card: {
    backgroundColor: colors.surface,
    borderColor: colors.border,
    borderWidth: 1,
    borderRadius: 16,
    padding: 20,
  },
  label: {
    color: colors.textMuted,
    fontSize: 13,
    marginTop: 16,
  },
  name: {
    color: colors.text,
    fontSize: 22,
    fontWeight: '600',
    marginTop: 4,
  },
  value: {
    color: colors.text,
    fontSize: 16,
    marginTop: 4,
  },
  amount: {
    color: colors.text,
    fontSize: 20,
    fontWeight: '600',
    marginTop: 4,
  },
  message: {
    color: colors.textMuted,
    fontSize: 15,
  },
  type: {
    color: colors.textMuted,
    fontSize: 14,
    marginTop: 4,
  },
  divider: {
    backgroundColor: colors.border,
    height: 1,
    marginVertical: 20,
  },
  date: {
    color: colors.textMuted,
    fontSize: 14,
    marginTop: 8,
  },
});
