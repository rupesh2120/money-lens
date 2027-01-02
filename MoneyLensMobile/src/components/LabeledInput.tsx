import { StyleSheet, Text, TextInput, View } from 'react-native';
import type { TextInputProps } from 'react-native';
import { colors } from '../theme/colors';

type LabeledInputProps = {
  inputRef?: React.Ref<React.ComponentRef<typeof TextInput>>;
  label: string;
  placeholder: string;
  value: string;
  onChangeText: (text: string) => void;
  keyboardType?: TextInputProps['keyboardType'];
  helperText?: string;
  onBlur?: TextInputProps['onBlur'];
  errorText?: string;
};

export function LabeledInput({
  inputRef,
  label,
  placeholder,
  value,
  onChangeText,
  keyboardType,
  helperText,
  onBlur,
  errorText,
}: LabeledInputProps) {
  return (
    <View style={styles.container}>
      <Text style={styles.label}>{label}</Text>

      <TextInput
        ref={inputRef}
        accessibilityLabel={label}
        style={styles.input}
        placeholder={placeholder}
        placeholderTextColor={colors.textMuted}
        value={value}
        onChangeText={onChangeText}
        keyboardType={keyboardType}
        onBlur={onBlur}
        accessibilityHint={errorText || helperText}
      />
      {helperText ? <Text style={styles.helperText}>{helperText}</Text> : null}
      {errorText ? (
        <Text accessibilityLiveRegion="polite" style={styles.errorText}>
          {errorText}
        </Text>
      ) : null}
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
  input: {
    backgroundColor: colors.surface,
    borderColor: colors.border,
    borderRadius: 12,
    borderWidth: 1,
    color: colors.text,
    fontSize: 16,
    minHeight: 52,
    paddingHorizontal: 16,
  },
  helperText: {
    color: colors.textMuted,
    fontSize: 13,
    lineHeight: 19,
    marginTop: 6,
  },
  errorText: {
    color: colors.error,
    fontSize: 13,
    lineHeight: 19,
    marginTop: 6,
  },
});
