import { View, StyleSheet } from 'react-native';
import { Colors } from '@/constants/Colors';

type Props = {
  percent: number;
};

export function ProgressBar({ percent }: Props) {
  return (
    <View style={styles.track}>
      <View style={[styles.fill, { width: `${Math.min(100, Math.max(0, percent))}%` }]} />
    </View>
  );
}

const styles = StyleSheet.create({
  track: {
    height: 6,
    backgroundColor: Colors.ink3,
    borderRadius: 6,
    marginTop: 14,
    overflow: 'hidden',
  },
  fill: {
    height: '100%',
    borderRadius: 6,
    backgroundColor: Colors.green,
  },
});
