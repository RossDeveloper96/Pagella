import { View, StyleSheet } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { Brand } from './Brand';
import { Colors } from '@/constants/Colors';

type Props = {
  right?: React.ReactNode;
};

export function TopBar({ right }: Props) {
  const insets = useSafeAreaInsets();

  return (
    <View style={[styles.bar, { paddingTop: 16 + insets.top }]}>
      <Brand />
      {right}
    </View>
  );
}

const styles = StyleSheet.create({
  bar: {
    paddingHorizontal: 20,
    paddingBottom: 12,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    backgroundColor: Colors.ink,
    zIndex: 30,
  },
});
