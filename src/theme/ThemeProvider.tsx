import React, { createContext, useContext, useMemo } from 'react';
import { useColorScheme } from 'react-native';
import {
  ColorTokens,
  darkColors,
  iconSize,
  lightColors,
  MIN_TOUCH_TARGET,
  radius,
  spacing,
  typography,
} from './tokens';

export type Theme = {
  dark: boolean;
  colors: ColorTokens;
  spacing: typeof spacing;
  radius: typeof radius;
  typography: typeof typography;
  iconSize: typeof iconSize;
  minTouchTarget: number;
};

export const buildTheme = (dark: boolean): Theme => ({
  dark,
  colors: dark ? darkColors : lightColors,
  spacing,
  radius,
  typography,
  iconSize,
  minTouchTarget: MIN_TOUCH_TARGET,
});

const ThemeContext = createContext<Theme>(buildTheme(false));

/**
 * Provides the active theme. For now it follows the system colour scheme;
 * a persisted user toggle is added later (bonus: dark mode).
 */
export function ThemeProvider({ children }: { children: React.ReactNode }) {
  const scheme = useColorScheme();
  const theme = useMemo(() => buildTheme(scheme === 'dark'), [scheme]);
  return (
    <ThemeContext.Provider value={theme}>{children}</ThemeContext.Provider>
  );
}

export const useTheme = (): Theme => useContext(ThemeContext);
