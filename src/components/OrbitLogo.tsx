import React, { useEffect, useRef } from 'react';
import { Animated, Easing, StyleSheet, View } from 'react-native';
import { useTheme } from '../theme';

type Props = {
  size?: number;
  /** Sends the moon round the planet; used on the splash screen. */
  animated?: boolean;
};


export function OrbitLogo({ size = 48, animated = false }: Props) {
  const theme = useTheme();
  const spin = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    if (!animated) {
      return;
    }
    const loop = Animated.loop(
      Animated.timing(spin, {
        toValue: 1,
        duration: 2400,
        easing: Easing.linear,
        useNativeDriver: true,
      }),
    );
    loop.start();
    return () => loop.stop();
  }, [animated, spin]);

  const planet = size * 0.46;
  const ringWidth = size * 0.92;
  const ringHeight = size * 0.34;
  const moon = Math.max(4, size * 0.14);
  const rotate = spin.interpolate({ inputRange: [0, 1], outputRange: ['0deg', '360deg'] });

  return (
    <View
      style={[styles.center, { width: size, height: size }]}
      accessible={false}
      importantForAccessibility="no-hide-descendants"
    >
      <View
        style={[
          styles.ring,
          {
            width: ringWidth,
            height: ringHeight,
            borderRadius: ringHeight,
            borderWidth: Math.max(1.5, size * 0.045),
            borderColor: theme.colors.textMuted,
          },
        ]}
      />
      <View
        style={{
          width: planet,
          height: planet,
          borderRadius: planet / 2,
          backgroundColor: theme.colors.primary,
        }}
      />
      <Animated.View
        style={[StyleSheet.absoluteFill, styles.center, { transform: [{ rotate }] }]}
      >
        <View
          style={[
            styles.moon,
            {
              top: size * 0.04,
              width: moon,
              height: moon,
              borderRadius: moon / 2,
              backgroundColor: theme.colors.favourite,
            },
          ]}
        />
      </Animated.View>
    </View>
  );
}

const styles = StyleSheet.create({
  center: { alignItems: 'center', justifyContent: 'center' },
  ring: { position: 'absolute', transform: [{ rotate: '-20deg' }] },
  moon: { position: 'absolute' },
});
