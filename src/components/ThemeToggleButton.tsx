import React from 'react';
import { Pressable, StyleSheet } from 'react-native';
import { useTheme, useThemePreference } from '../theme';
import { Icon } from './Icon';


export function ThemeToggleButton() {
  const theme = useTheme();
  const { setPreference } = useThemePreference();
  const label = theme.dark ? 'Switch to light theme' : 'Switch to dark theme';

  return (
    <Pressable
      testID="theme-toggle"
      onPress={() => setPreference(theme.dark ? 'light' : 'dark')}
      role="button"
      aria-label={label}
      hitSlop={theme.spacing.xs}
      style={({ pressed }) => [
        styles.button,
        {
          width: theme.minTouchTarget,
          height: theme.minTouchTarget,
          borderRadius: theme.radius.pill,
          opacity: pressed ? 0.6 : 1,
        },
      ]}
    >
      <Icon name={theme.dark ? 'sun' : 'moon'} color={theme.colors.text} />
    </Pressable>
  );
}

const styles = StyleSheet.create({
  button: { alignItems: 'center', justifyContent: 'center' },
});
