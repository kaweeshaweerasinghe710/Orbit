import React, { useEffect, useRef } from 'react';
import { ActivityIndicator, Animated, StyleSheet, View } from 'react-native';
import { useTheme } from '../theme';
import { AppText } from './AppText';
import { OrbitLogo } from './OrbitLogo';

export function SplashScreen() {
  const theme = useTheme();
  const fade = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    Animated.timing(fade, { toValue: 1, duration: 400, useNativeDriver: true }).start();
  }, [fade]);

  return (
    <View
      testID="splash-screen"
      role="progressbar"
      aria-label="Loading Orbit"
      style={[styles.root, { backgroundColor: theme.colors.background }]}
    >
      <Animated.View style={[styles.center, { opacity: fade, gap: theme.spacing.lg }]}>
        <OrbitLogo size={112} animated />
        <View style={[styles.center, { gap: theme.spacing.xs }]}>
          <AppText variant="display">
            Orbit
          </AppText>
          <AppText muted>Space news, every day.</AppText>
        </View>
      </Animated.View>
      <ActivityIndicator
        color={theme.colors.primary}
        style={[styles.loader, { bottom: theme.spacing.xxl * 2 }]}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  root: { flex: 1, alignItems: 'center', justifyContent: 'center' },
  center: { alignItems: 'center' },
  loader: { position: 'absolute' },
});
