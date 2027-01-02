import { useRef } from 'react';
import { useAssetForm } from './useAssetForm';
import { useHeaderHeight } from '@react-navigation/elements';
import {
  Keyboard,
  KeyboardAvoidingView,
  type TextInput,
  Platform,
  ScrollView,
  StyleSheet,
  Text,
  View,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { LabeledInput } from '../../components/LabeledInput';
import { PrimaryButton } from '../../components/PrimaryButton';
import { colors } from '../../theme/colors';
import { AssetTypeSelector } from './AssetTypeSelector';

export function AddAssetScreen() {
  const scroll = useRef<React.ComponentRef<typeof ScrollView>>(null);
  const dateInput = useRef<React.ComponentRef<typeof TextInput>>(null);
  const headerHeight = useHeaderHeight();
  const {
    assetType,
    selectType,
    institution,
    setInstitution,
    name,
    date,
    current,
    invested,
  } = useAssetForm();

  return (
    <SafeAreaView style={styles.screen} edges={['left', 'right', 'bottom']}>
      <KeyboardAvoidingView
        style={styles.screen}
        behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
        keyboardVerticalOffset={headerHeight + 12}
      >
        <ScrollView
          ref={scroll}
          onLayout={() => {
            // Android may keep focus when Back hides and reopens the keyboard.
            if (
              Platform.OS === 'android' &&
              Keyboard.isVisible() &&
              dateInput.current?.isFocused()
            ) {
              scroll.current?.scrollToEnd({ animated: false });
            }
          }}
          contentContainerStyle={styles.content}
          keyboardShouldPersistTaps="handled"
        >
          <Text style={styles.description}>
            Add details of an investment or another asset.
          </Text>

          <AssetTypeSelector selectedType={assetType} onSelect={selectType} />

          <LabeledInput
            label="Asset name"
            placeholder="For example, Savings account"
            {...name}
          />

          {assetType !== null && assetType !== 'Bank account' && (
            <LabeledInput
              label="Invested amount (₹) — optional"
              placeholder="For example, 20000"
              {...invested}
              keyboardType="decimal-pad"
              helperText="The amount you originally put into this asset."
            />
          )}

          <LabeledInput
            label="Current value (₹)"
            placeholder="For example, 25000"
            {...current}
            keyboardType="decimal-pad"
            helperText="Your estimate of what this asset is worth on the value date."
          />

          <LabeledInput
            label="Institution — optional"
            placeholder="For example, your bank"
            value={institution}
            onChangeText={setInstitution}
          />

          <LabeledInput
            inputRef={dateInput}
            label="Value date"
            placeholder="YYYY-MM-DD"
            {...date}
            helperText="The date this value applies to, not necessarily the purchase date."
          />

          <Text style={styles.sourceNote}>Source: Manually entered</Text>

          <View style={styles.saveArea}>
            <PrimaryButton label="Save asset" disabled />
            <Text style={styles.helperText}>
              Saving will be available in a future step.
            </Text>
          </View>
        </ScrollView>
      </KeyboardAvoidingView>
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
    paddingBottom: 40,
  },
  description: {
    color: colors.textMuted,
    fontSize: 15,
    lineHeight: 22,
  },
  saveArea: {
    marginTop: 24,
  },
  helperText: {
    color: colors.textMuted,
    fontSize: 13,
    lineHeight: 19,
    marginTop: 8,
    textAlign: 'center',
  },
  sourceNote: {
    color: colors.textMuted,
    fontSize: 13,
    marginTop: 8,
  },
});
