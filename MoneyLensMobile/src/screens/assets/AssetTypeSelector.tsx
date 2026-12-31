import { Pressable, StyleSheet, Text, View } from 'react-native';
import { ASSET_TYPES } from '../../constants/assetTypes';
import type { AssetType } from '../../constants/assetTypes';
import { colors } from '../../theme/colors';

type AssetTypeSelectorProps = {
  selectedType: AssetType | null;
  onSelect: (type: AssetType) => void;
};

export function AssetTypeSelector({
  selectedType,
  onSelect,
}: AssetTypeSelectorProps) {
  return (
    <View style={styles.container}>
      <Text style={styles.label}>Asset type</Text>

      <View style={styles.options}>
        {ASSET_TYPES.map(type => {
          const isSelected = selectedType === type;

          return (
            <Pressable
              key={type}
              accessibilityRole="radio"
              accessibilityState={{ checked: isSelected }}
              onPress={() => onSelect(type)}
              style={[styles.option, isSelected && styles.selectedOption]}
            >
              <Text style={styles.optionText}>
                {isSelected ? `✓ ${type}` : type}
              </Text>
            </Pressable>
          );
        })}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    marginTop: 24,
  },
  label: {
    color: colors.text,
    fontSize: 14,
    fontWeight: '600',
    marginBottom: 8,
  },
  options: {
    flexDirection: 'row',
    flexWrap: 'wrap',
  },
  option: {
    backgroundColor: colors.surface,
    borderColor: colors.border,
    borderRadius: 12,
    borderWidth: 1,
    justifyContent: 'center',
    minHeight: 48,
    paddingHorizontal: 14,
    marginRight: 8,
    marginBottom: 8,
  },
  selectedOption: {
    borderColor: colors.primary,
    backgroundColor: colors.primaryLight,
  },
  optionText: {
    color: colors.text,
    fontSize: 14,
  },
});
