import React, { useEffect, useMemo, useRef } from 'react';
import { Animated, Easing, StyleSheet, View } from 'react-native';
import { useTheme } from '../theme';

type Star = { top: string; left: string; size: number; group: number };

function seeded(seed: number) {
  let value = seed;
  return () => {
    value = (value * 16807) % 2147483647;
    return value / 2147483647;
  };
}

function makeStars(count: number): Star[] {
  const random = seeded(42);
  return Array.from({ length: count }, () => ({
    top: `${(random() * 100).toFixed(2)}%`,
    left: `${(random() * 100).toFixed(2)}%`,
    size: random() < 0.85 ? 2 : 3,
    group: Math.floor(random() * 3),
  }));
}

const GROUPS = 3;


export function Starfield({ count = 48 }: { count?: number }) {
  const theme = useTheme();
  const stars = useMemo(() => makeStars(count), [count]);
  const twinkles = useRef(
    Array.from({ length: GROUPS }, () => new Animated.Value(0.3)),
  ).current;

  useEffect(() => {
    const loops = twinkles.map((value, index) =>
      Animated.loop(
        Animated.sequence([
          Animated.delay(index * 700),
          Animated.timing(value, {
            toValue: 1,
            duration: 1600,
            easing: Easing.inOut(Easing.quad),
            useNativeDriver: true,
          }),
          Animated.timing(value, {
            toValue: 0.3,
            duration: 1600,
            easing: Easing.inOut(Easing.quad),
            useNativeDriver: true,
          }),
        ]),
      ),
    );
    loops.forEach(loop => loop.start());
    return () => loops.forEach(loop => loop.stop());
  }, [twinkles]);

  return (
    <View
      pointerEvents="none"
      style={StyleSheet.absoluteFill}
      accessible={false}
      importantForAccessibility="no-hide-descendants"
    >
      {stars.map((star, index) => (
        <Animated.View
          key={index}
          style={[
            styles.star,
            {
              top: star.top as `${number}%`,
              left: star.left as `${number}%`,
              width: star.size,
              height: star.size,
              borderRadius: star.size / 2,
              backgroundColor: theme.colors.textMuted,
              opacity: twinkles[star.group],
            },
          ]}
        />
      ))}
    </View>
  );
}

const styles = StyleSheet.create({
  star: { position: 'absolute' },
});
