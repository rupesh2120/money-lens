import { useEffect, useRef, useState } from 'react';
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

import { nanoid } from '@reduxjs/toolkit';
import { createAssetRequest } from '../../features/wealth/createAssetRequest';
import { createAsset } from '../../features/wealth/api/createAsset';
import { fetchWealth } from '../../features/wealth/wealthSlice';
import { useAppDispatch } from '../../store/hooks';
import { getInrAmountError } from '../../utils/isValidInrAmount';
import { isValidValuationDate } from '../../utils/isValidValuationDate';

type AddAssetScreenProps = {
  uid?: string;
  onSaved: () => void;
};

export function AddAssetScreen({ uid, onSaved }: AddAssetScreenProps) {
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

  const dispatch = useAppDispatch();

  const [saving, setSaving] = useState(false);
  const [saveMessage, setSaveMessage] = useState('');

  const savingRef = useRef(false);
  const activeRef = useRef(true);

  const pendingRef = useRef<{
    fingerprint: string;
    key: string;
  } | null>(null);

  useEffect(() => {
    activeRef.current = true;

    return () => {
      activeRef.current = false;
    };
  }, []);

  async function handleSave() {
    if (!uid || savingRef.current) return;

    // Show the existing field errors if the user presses Save directly.
    name.onBlur();
    current.onBlur();
    invested.onBlur();
    date.onBlur();

    if (!assetType) {
      setSaveMessage('Choose an asset type.');
      return;
    }

    if (!name.value.trim() || name.value.trim().length > 100) {
      setSaveMessage('Enter an asset name of up to 100 characters.');
      return;
    }

    if (institution.trim().length > 100) {
      setSaveMessage('Institution must be 100 characters or less.');
      return;
    }

    if (getInrAmountError(current.value)) {
      setSaveMessage('Check the current value.');
      return;
    }

    if (
      assetType !== 'Bank account' &&
      invested.value !== '' &&
      getInrAmountError(invested.value)
    ) {
      setSaveMessage('Check the invested amount.');
      return;
    }

    if (!isValidValuationDate(date.value)) {
      setSaveMessage('Enter a valid value date.');
      return;
    }

    const request = createAssetRequest({
      assetType,
      name: name.value,
      institution,
      currentValue: current.value,
      investedAmount: invested.value,
      valuationDate: date.value,
    });

    const fingerprint = JSON.stringify(request);

    if (pendingRef.current && pendingRef.current.fingerprint !== fingerprint) {
      setSaveMessage(
        'The previous save may have completed. Check Wealth before saving different details.',
      );
      return;
    }

    if (!pendingRef.current) {
      pendingRef.current = {
        fingerprint,
        key: nanoid(),
      };
    }

    savingRef.current = true;
    setSaving(true);
    setSaveMessage('');

    try {
      await createAsset(request, pendingRef.current.key, uid);

      if (!activeRef.current) return;

      // Wealth's existing Redux action fetches the saved list.
      dispatch(fetchWealth());
      onSaved();
    } catch {
      if (activeRef.current) {
        setSaveMessage(
          'Save could not be confirmed. Check Wealth, or retry these same details.',
        );
      }
    } finally {
      savingRef.current = false;

      if (activeRef.current) {
        setSaving(false);
      }
    }
  }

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
            <PrimaryButton
              label={saving ? 'Saving...' : 'Save asset'}
              disabled={!uid || saving}
              onPress={handleSave}
            />

            {!uid && (
              <Text style={styles.helperText}>Sign in to save an asset.</Text>
            )}

            {saveMessage !== '' && (
              <Text style={styles.helperText}>{saveMessage}</Text>
            )}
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
