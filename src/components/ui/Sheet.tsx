import { useEffect, useRef } from 'react';
import {
  View, Pressable, ScrollView, StyleSheet, Animated, Dimensions, useWindowDimensions,
} from 'react-native';
import { Colors } from '@/constants/Colors';
import { Radius, Breakpoints } from '@/constants/Layout';

type Props = {
  visible: boolean;
  onClose: () => void;
  children: React.ReactNode;
};

export function Sheet({ visible, onClose, children }: Props) {
  const { width } = useWindowDimensions();
  const isDesktop = width >= Breakpoints.desktop;
  const opacity = useRef(new Animated.Value(0)).current;
  const slide = useRef(new Animated.Value(1)).current;

  useEffect(() => {
    Animated.parallel([
      Animated.timing(opacity, { toValue: visible ? 1 : 0, duration: 250, useNativeDriver: true }),
      Animated.spring(slide, { toValue: visible ? 0 : 1, useNativeDriver: true, damping: 20, stiffness: 200 }),
    ]).start();
  }, [visible, opacity, slide]);

  if (!visible) return null;

  return (
    <>
      <Animated.View style={[styles.scrim, { opacity }]}>
        <Pressable style={StyleSheet.absoluteFill} onPress={onClose} />
      </Animated.View>
      <Animated.View
        style={[
          styles.sheet,
          isDesktop && styles.sheetDesktop,
          {
            transform: isDesktop
              ? [{ scale: Animated.add(0.98, Animated.multiply(slide, -0.02)).interpolate({ inputRange: [-1, 1], outputRange: [0.96, 1] }) }]
              : [{ translateY: slide.interpolate({ inputRange: [0, 1], outputRange: [0, 500] }) }],
          },
        ]}
      >
        {!isDesktop && <View style={styles.grab} />}
        <ScrollView showsVerticalScrollIndicator={false}>{children}</ScrollView>
      </Animated.View>
    </>
  );
}

const styles = StyleSheet.create({
  scrim: {
    position: 'absolute', top: 0, left: 0, right: 0, bottom: 0,
    backgroundColor: 'rgba(4,6,12,0.6)',
    zIndex: 50,
  },
  sheet: {
    position: 'absolute',
    left: 0,
    right: 0,
    bottom: 0,
    zIndex: 60,
    maxWidth: 460,
    alignSelf: 'center',
    backgroundColor: Colors.ink2,
    borderWidth: 1,
    borderColor: Colors.line,
    borderBottomWidth: 0,
    borderTopLeftRadius: Radius.sheet,
    borderTopRightRadius: Radius.sheet,
    paddingHorizontal: 20,
    paddingBottom: 24,
    paddingTop: 10,
    maxHeight: '90%',
  },
  sheetDesktop: {
    bottom: 'auto' as unknown as number,
    top: '50%' as unknown as number,
    left: '50%' as unknown as number,
    right: 'auto' as unknown as number,
    width: 440,
    borderRadius: Radius.xxl,
    borderBottomWidth: 1,
    transform: [{ translateX: -220 }, { translateY: -200 }],
  },
  grab: {
    width: 40,
    height: 4,
    borderRadius: 4,
    backgroundColor: Colors.line,
    alignSelf: 'center',
    marginTop: 6,
    marginBottom: 14,
  },
});
