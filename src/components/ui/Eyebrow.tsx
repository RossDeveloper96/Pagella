import { View, Text, StyleSheet } from 'react-native';
import { Colors } from '@/constants/Colors';
import { Type } from '@/constants/Typography';

type Props = {
  label: string;
  count?: string | number;
};

export function Eyebrow({ label, count }: Props) {
  return (
    <View style={styles.row}>
      <Text style={styles.label}>{label}</Text>
      {count !== undefined && <Text style={styles.count}>{count}</Text>}
    </View>
  );
}

const styles = StyleSheet.create({
  row: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-end',
    marginTop: 18,
    marginBottom: 10,
    marginHorizontal: 4,
  },
  label: {
    ...Type.eyebrow,
    color: Colors.muted,
  },
  count: {
    ...Type.eyebrow,
    color: Colors.green,
  },
});
