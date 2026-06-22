import { View, StyleSheet, ViewStyle } from 'react-native';
import { Colors } from '@/constants/Colors';
import { Radius } from '@/constants/Layout';

type Props = {
  children: React.ReactNode;
  style?: ViewStyle;
};

export function Card({ children, style }: Props) {
  return <View style={[styles.card, style]}>{children}</View>;
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: Colors.ink2,
    borderWidth: 1,
    borderColor: Colors.line,
    borderRadius: Radius.xxl,
    padding: 16,
  },
});
