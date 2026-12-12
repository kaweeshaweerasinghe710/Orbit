import AsyncStorage from '@react-native-async-storage/async-storage';
import type { ColorSchemeName } from 'react-native';


export const THEME_PREFERENCES = ['system', 'light', 'dark'] as const;
export type ThemePreference = (typeof THEME_PREFERENCES)[number];

export const DEFAULT_THEME_PREFERENCE: ThemePreference = 'system';

export const isThemePreference = (value: unknown): value is ThemePreference =>
  typeof value === 'string' &&
  (THEME_PREFERENCES as readonly string[]).includes(value);


export const resolveIsDark = (
  preference: ThemePreference,
  systemScheme: ColorSchemeName | null | undefined,
): boolean =>
  preference === 'system' ? systemScheme === 'dark' : preference === 'dark';


export const THEME_PREFERENCE_KEY = 'orbit/theme-preference/v1';

export const themePreferenceStorage = {
 
  async load(): Promise<ThemePreference> {
    try {
      const stored = await AsyncStorage.getItem(THEME_PREFERENCE_KEY);
      return isThemePreference(stored) ? stored : DEFAULT_THEME_PREFERENCE;
    } catch {
      return DEFAULT_THEME_PREFERENCE;
    }
  },

  async save(preference: ThemePreference): Promise<void> {
    await AsyncStorage.setItem(THEME_PREFERENCE_KEY, preference);
  },
};
