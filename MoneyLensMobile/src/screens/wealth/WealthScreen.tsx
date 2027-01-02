import { useCallback } from 'react';
import { useFocusEffect } from '@react-navigation/native';
import { FlatList, Pressable, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { clearWealth, fetchWealth } from '../../features/wealth/wealthSlice';
import { useAppDispatch, useAppSelector } from '../../store/hooks';
import { colors } from '../../theme/colors';

import { formatInrAmount } from '../../utils/formatInrAmount';

type WealthScreenProps = {
  guest: boolean;
  onOpenAsset: (assetId: string) => void;
};

export function WealthScreen({ guest, onOpenAsset }: WealthScreenProps) {
  const dispatch = useAppDispatch();
  const { items, hasMore, status } = useAppSelector(state => state.wealth);

  useFocusEffect(
    useCallback(() => {
      if (guest) {
        dispatch(clearWealth());
        return;
      }

      const request = dispatch(fetchWealth());

      return () => {
        request.abort();
      };
    }, [dispatch, guest]),
  );

  let message = '';

  if (guest || status === 'guest') {
    message = 'Sign in to see your saved assets.';
  } else if (status === 'idle' || status === 'loading') {
    message = 'Loading assets...';
  } else if (status === 'error') {
    message = 'Unable to load assets. Please try again.';
  } else if (items.length === 0) {
    message = 'No saved assets yet.';
  }

  return (
    <SafeAreaView style={styles.screen}>
      <View style={styles.content}>
        <Text accessibilityRole="header" style={styles.title}>
          Wealth
        </Text>

        {message !== '' && <Text style={styles.message}>{message}</Text>}

        <FlatList
          data={guest ? [] : items}
          keyExtractor={item => item.id}
          renderItem={({ item }) => (
            <Pressable
              style={styles.card}
              accessibilityRole="button"
              accessibilityLabel={`Open ${item.name} details`}
              onPress={() => onOpenAsset(item.id)}
            >
              <View style={styles.cardRow}>
                <View style={styles.assetInformation}>
                  <Text style={styles.assetName}>{item.name}</Text>
                  <Text style={styles.assetType}>{item.type}</Text>

                  {item.valuation && (
                    <Text style={styles.assetType}>
                      Value date: {item.valuation.date}
                    </Text>
                  )}
                </View>

                <View style={styles.valueContainer}>
                  <Text style={styles.assetValue}>
                    {item.valuation
                      ? formatInrAmount(item.valuation.amount)
                      : 'Value unavailable'}
                  </Text>

                  <Text style={styles.chevron}>›</Text>
                </View>
              </View>
            </Pressable>
          )}
          ListFooterComponent={
            !guest && hasMore ? (
              <Text style={styles.message}>Showing the first 50 assets.</Text>
            ) : undefined
          }
        />
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: colors.background },
  content: { flex: 1, padding: 24 },
  title: { color: colors.text, fontSize: 28, fontWeight: '700' },
  message: { color: colors.textMuted, fontSize: 15, marginTop: 16 },
  card: {
    backgroundColor: colors.surface,
    borderColor: colors.border,
    borderWidth: 1,
    borderRadius: 16,
    padding: 16,
    marginTop: 16,
  },
  assetName: { color: colors.text, fontSize: 16, fontWeight: '600' },
  assetType: { color: colors.textMuted, fontSize: 14, marginTop: 4 },
  assetValue: {
    color: colors.text,
    fontSize: 16,
    fontWeight: '600',
    flexShrink: 1,
    textAlign: 'right',
  },
  cardRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: 12,
  },
  assetInformation: {
    flex: 1,
  },
  valueContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    flexShrink: 1,
    gap: 8,
  },
  chevron: {
    color: colors.textMuted,
    fontSize: 24,
  },
});
