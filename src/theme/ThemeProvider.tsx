import React, {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
} from 'react';
import { useColorScheme } from 'react-native';
import {
  DEFAULT_THEME_PREFERENCE,
  resolveIsDark,
  ThemePreference,
  themePreferenceStorage,
} from './themePreference';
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

type ThemePreferenceContextValue = {
  preference: ThemePreference;
  setPreference: (preference: ThemePreference) => void;
};

const ThemeContext = createContext<Theme>(buildTheme(false));
const ThemePreferenceContext = createContext<ThemePreferenceContextValue>({
  preference: DEFAULT_THEME_PREFERENCE,
  setPreference: () => {},
});

/**
 * Provides the active theme. The user's choice (system / light / dark) is
 * persisted with AsyncStorage, so it survives app restarts; 'system' keeps
 * following the device setting live.
 */
export function ThemeProvider({ children }: { children: React.ReactNode }) {
  const systemScheme = useColorScheme();
  const [preference, setPreferenceState] = useState<ThemePreference>(
    DEFAULT_THEME_PREFERENCE,
  );
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    let cancelled = false;
    themePreferenceStorage.load().then(stored => {
      if (!cancelled) {
        setPreferenceState(stored);
        setLoaded(true);
      }
    });
    return () => {
      cancelled = true;
    };
  }, []);

  const setPreference = useCallback((next: ThemePreference) => {
    setPreferenceState(next);
    // A failed write only means the choice isn't remembered next launch.
    themePreferenceStorage.save(next).catch(() => {});
  }, []);

  const theme = useMemo(
    () => buildTheme(resolveIsDark(preference, systemScheme)),
    [preference, systemScheme],
  );
  const preferenceValue = useMemo(
    () => ({ preference, setPreference }),
    [preference, setPreference],
  );

  // Wait for the stored choice so the app doesn't flash the wrong theme.
  if (!loaded) {
    return null;
  }

  return (
    <ThemePreferenceContext.Provider value={preferenceValue}>
      <ThemeContext.Provider value={theme}>{children}</ThemeContext.Provider>
    </ThemePreferenceContext.Provider>
  );
}

export const useTheme = (): Theme => useContext(ThemeContext);

/** Read and change the user's appearance choice. */
export const useThemePreference = (): ThemePreferenceContextValue =>
  useContext(ThemePreferenceContext);
