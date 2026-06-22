import { View, Text, StyleSheet, ViewStyle, TextStyle } from 'react-native';
import { Colors } from '@/constants/Colors';
import { FontFamily } from '@/constants/Typography';

type Variant = 'up' | 'vote' | 'done';

type Props = {
  label: string;
  variant: Variant;
};

export function Tag({ label, variant }: Props) {
  return (
    <View style={[styles.base, variantBg[variant]]}>
      <Text style={[styles.text, variantText[variant]]}>{label}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  base: {
    paddingVertical: 5,
    paddingHorizontal: 9,
    borderRadius: 8,
  },
  text: {
    fontFamily: FontFamily.displayBold,
    fontSize: 12,
    letterSpacing: 0.6,
  },
});

const variantBg: Record<Variant, ViewStyle> = {
  up: { backgroundColor: 'rgba(25,208,139,0.13)' },
  vote: { backgroundColor: Colors.rosa },
  done: { backgroundColor: Colors.ink3 },
};

const variantText: Record<Variant, TextStyle> = {
  up: { color: Colors.green },
  vote: { color: '#3A1F14' },
  done: { color: Colors.muted },
};
