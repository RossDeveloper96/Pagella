import { Pressable, Text, StyleSheet } from 'react-native';
import { Colors } from '@/constants/Colors';
import { FontFamily } from '@/constants/Typography';
import { Radius } from '@/constants/Layout';

type Props = {
  label: string;
  selected: boolean;
  onPress: () => void;
};

export function Chip({ label, selected, onPress }: Props) {
  return (
    <Pressable
      onPress={onPress}
      style={[styles.chip, selected && styles.selected]}
    >
      <Text style={[styles.text, selected && styles.selectedText]}>{label}</Text>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  chip: {
    flex: 1,
    alignItems: 'center',
    backgroundColor: Colors.ink3,
    borderWidth: 1,
    borderColor: Colors.line,
    borderRadius: Radius.md,
    paddingVertical: 11,
    paddingHorizontal: 4,
  },
  selected: {
    backgroundColor: 'rgba(25,208,139,0.14)',
    borderColor: Colors.green,
  },
  text: {
    fontFamily: FontFamily.displayBold,
    fontSize: 15,
    color: Colors.muted,
  },
  selectedText: {
    color: Colors.green,
  },
});
