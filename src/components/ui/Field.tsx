import { View, Text, TextInput, StyleSheet, TextInputProps } from 'react-native';
import { Colors } from '@/constants/Colors';
import { FontFamily } from '@/constants/Typography';
import { Radius } from '@/constants/Layout';

type Props = TextInputProps & {
  label: string;
};

export function Field({ label, ...inputProps }: Props) {
  return (
    <View style={styles.field}>
      <Text style={styles.label}>{label}</Text>
      <TextInput
        {...inputProps}
        style={styles.input}
        placeholderTextColor={Colors.faint}
        selectionColor={Colors.green}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  field: {
    marginBottom: 13,
  },
  label: {
    fontFamily: FontFamily.bodySemiBold,
    fontSize: 11,
    letterSpacing: 1,
    textTransform: 'uppercase',
    color: Colors.muted,
    marginBottom: 7,
  },
  input: {
    backgroundColor: Colors.ink3,
    borderWidth: 1,
    borderColor: Colors.line,
    borderRadius: Radius.md,
    color: Colors.chalk,
    fontFamily: FontFamily.body,
    fontSize: 14,
    paddingVertical: 12,
    paddingHorizontal: 13,
  },
});
