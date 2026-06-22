import { Pressable, Text, StyleSheet, ViewStyle, TextStyle } from 'react-native';
import { Colors } from '@/constants/Colors';
import { FontFamily } from '@/constants/Typography';
import { Radius } from '@/constants/Layout';

type Variant = 'primary' | 'ghost' | 'rosa' | 'wa' | 'sm';

type Props = {
  label: string;
  onPress?: () => void;
  variant?: Variant;
  disabled?: boolean;
  icon?: React.ReactNode;
  style?: ViewStyle;
};

export function Button({ label, onPress, variant = 'primary', disabled, icon, style }: Props) {
  const containerStyle: ViewStyle[] = [styles.base, variantStyles[variant]];
  const textStyle: TextStyle[] = [styles.text, variantTextStyles[variant]];

  if (variant === 'sm') {
    containerStyle.push(styles.sm);
    textStyle.push(styles.smText);
  }
  if (disabled) {
    containerStyle.push(styles.disabled);
    textStyle.push(styles.disabledText);
  }
  if (style) containerStyle.push(style);

  return (
    <Pressable
      onPress={onPress}
      disabled={disabled}
      style={({ pressed }) => [
        ...containerStyle,
        pressed && !disabled && styles.pressed,
      ]}
    >
      {icon}
      <Text style={textStyle}>{label}</Text>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  base: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 5,
    paddingVertical: 15,
    paddingHorizontal: 16,
    borderRadius: Radius.lg,
  },
  text: {
    fontFamily: FontFamily.bodyBold,
    fontSize: 15,
    letterSpacing: 0.2,
  },
  pressed: {
    transform: [{ scale: 0.97 }],
    opacity: 0.9,
  },
  sm: {
    paddingVertical: 10,
    paddingHorizontal: 16,
    borderRadius: 13,
  },
  smText: {
    fontSize: 13,
  },
  disabled: {
    backgroundColor: Colors.ink3,
  },
  disabledText: {
    color: Colors.faint,
  },
});

const variantStyles: Record<Variant, ViewStyle> = {
  primary: { backgroundColor: Colors.green },
  ghost: { backgroundColor: 'transparent', borderWidth: 1, borderColor: Colors.line },
  rosa: { backgroundColor: Colors.rosa },
  wa: { backgroundColor: '#25D366' },
  sm: { backgroundColor: Colors.green },
};

const variantTextStyles: Record<Variant, TextStyle> = {
  primary: { color: '#04140D' },
  ghost: { color: Colors.chalk },
  rosa: { color: '#3A1F14' },
  wa: { color: '#04140D' },
  sm: { color: '#04140D' },
};
