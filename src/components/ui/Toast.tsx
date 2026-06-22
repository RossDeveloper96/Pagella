import { useEffect, useRef, useCallback } from 'react';
import { View, Text, StyleSheet, Animated } from 'react-native';
import { Colors } from '@/constants/Colors';
import { FontFamily } from '@/constants/Typography';
import { Radius } from '@/constants/Layout';

type Props = {
  message: string | null;
  gold?: boolean;
  onHide: () => void;
};

export function Toast({ message, gold, onHide }: Props) {
  const opacity = useRef(new Animated.Value(0)).current;
  const translateY = useRef(new Animated.Value(20)).current;

  const hide = useCallback(() => {
    Animated.parallel([
      Animated.timing(opacity, { toValue: 0, duration: 250, useNativeDriver: true }),
      Animated.timing(translateY, { toValue: 20, duration: 250, useNativeDriver: true }),
    ]).start(onHide);
  }, [opacity, translateY, onHide]);

  useEffect(() => {
    if (!message) return;
    Animated.parallel([
      Animated.timing(opacity, { toValue: 1, duration: 300, useNativeDriver: true }),
      Animated.timing(translateY, { toValue: 0, duration: 300, useNativeDriver: true }),
    ]).start();
    const t = setTimeout(hide, 2600);
    return () => clearTimeout(t);
  }, [message, opacity, translateY, hide]);

  if (!message) return null;

  return (
    <View style={styles.container} pointerEvents="none">
      <Animated.View
        style={[
          styles.pop,
          gold && styles.gold,
          { opacity, transform: [{ translateY }] },
        ]}
      >
        <Text style={styles.text}>{message}</Text>
      </Animated.View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    position: 'absolute',
    left: 0,
    right: 0,
    bottom: 96,
    zIndex: 80,
    alignItems: 'center',
  },
  pop: {
    backgroundColor: Colors.green,
    paddingVertical: 12,
    paddingHorizontal: 18,
    borderRadius: Radius.pill,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  gold: {
    backgroundColor: Colors.gold,
  },
  text: {
    fontFamily: FontFamily.bodyBold,
    fontSize: 13.5,
    color: '#04140D',
  },
});
