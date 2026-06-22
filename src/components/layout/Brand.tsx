import { View, Text, StyleSheet } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { BrandMark } from '@/components/icons';
import { Colors } from '@/constants/Colors';
import { FontFamily } from '@/constants/Typography';
import { Shadow } from '@/constants/Layout';

export function Brand() {
  return (
    <View style={styles.brand}>
      <LinearGradient
        colors={[Colors.green, '#0FAE73']}
        start={{ x: 0.2, y: 0.1 }}
        end={{ x: 0.8, y: 0.9 }}
        style={styles.mark}
      >
        <BrandMark />
      </LinearGradient>
      <View>
        <Text style={styles.title}>
          Pag<Text style={styles.accent}>e</Text>lla
        </Text>
        <Text style={styles.subtitle}>il calcetto del paese</Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  brand: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
  },
  mark: {
    width: 34,
    height: 34,
    borderRadius: 10,
    alignItems: 'center',
    justifyContent: 'center',
    ...Shadow.green,
  },
  title: {
    fontFamily: FontFamily.displayExtraBold,
    fontSize: 24,
    letterSpacing: 0.5,
    color: Colors.chalk,
    lineHeight: 26,
  },
  accent: {
    color: Colors.green,
  },
  subtitle: {
    fontFamily: FontFamily.bodySemiBold,
    fontSize: 10.5,
    letterSpacing: 1.5,
    textTransform: 'uppercase',
    color: Colors.muted,
    marginTop: 1,
  },
});
