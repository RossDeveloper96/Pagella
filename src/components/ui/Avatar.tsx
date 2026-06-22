import { View, Text, Image, StyleSheet } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { AvatarGradients } from '@/constants/Colors';
import { FontFamily } from '@/constants/Typography';

type Props = {
  name: string;
  photo?: string | null;
  size?: number;
  index?: number;
};

export function Avatar({ name, photo, size = 40, index = 0 }: Props) {
  const initials = name
    .split(' ')
    .map((w) => w[0])
    .slice(0, 2)
    .join('');
  const grad = AvatarGradients[index % AvatarGradients.length];
  const fontSize = Math.round(size * 0.38);

  if (photo) {
    return (
      <Image
        source={{ uri: photo }}
        style={[styles.base, { width: size, height: size, borderRadius: size / 2 }]}
      />
    );
  }

  return (
    <LinearGradient
      colors={[grad[0], grad[1]]}
      start={{ x: 0.15, y: 0.15 }}
      end={{ x: 0.85, y: 0.85 }}
      style={[styles.base, { width: size, height: size, borderRadius: size / 2 }]}
    >
      <Text style={[styles.initials, { fontSize }]}>{initials}</Text>
    </LinearGradient>
  );
}

const styles = StyleSheet.create({
  base: {
    alignItems: 'center',
    justifyContent: 'center',
    overflow: 'hidden',
  },
  initials: {
    fontFamily: FontFamily.displayBold,
    color: '#0A0D16',
  },
});
