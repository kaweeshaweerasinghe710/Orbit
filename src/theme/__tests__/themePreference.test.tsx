import React from 'react';
import ReactTestRenderer from 'react-test-renderer';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { ThemeProvider, useTheme, useThemePreference } from '../ThemeProvider';
import {
  isThemePreference,
  resolveIsDark,
  THEME_PREFERENCE_KEY,
  themePreferenceStorage,
} from '../themePreference';
import { darkColors, lightColors } from '../tokens';

beforeEach(async () => {
  await AsyncStorage.clear();
});

describe('resolveIsDark', () => {
  it('follows the device when the preference is system', () => {
    expect(resolveIsDark('system', 'dark')).toBe(true);
    expect(resolveIsDark('system', 'light')).toBe(false);
    expect(resolveIsDark('system', null)).toBe(false);
  });

  it('lets an explicit choice override the device', () => {
    expect(resolveIsDark('dark', 'light')).toBe(true);
    expect(resolveIsDark('light', 'dark')).toBe(false);
  });
});

describe('themePreferenceStorage', () => {
  it('defaults to system when nothing is stored', async () => {
    await expect(themePreferenceStorage.load()).resolves.toBe('system');
  });

  it('ignores unknown stored values', async () => {
    await AsyncStorage.setItem(THEME_PREFERENCE_KEY, 'purple');
    await expect(themePreferenceStorage.load()).resolves.toBe('system');
    expect(isThemePreference('purple')).toBe(false);
  });

  it('round-trips a saved choice', async () => {
    await themePreferenceStorage.save('dark');
    await expect(themePreferenceStorage.load()).resolves.toBe('dark');
  });
});

describe('ThemeProvider', () => {
  type Captured = {
    dark: boolean;
    background: string;
    setPreference: (p: 'system' | 'light' | 'dark') => void;
  };

  const renderProvider = async () => {
    const captured: { current?: Captured } = {};
    function Probe() {
      const theme = useTheme();
      const { setPreference } = useThemePreference();
      captured.current = {
        dark: theme.dark,
        background: theme.colors.background,
        setPreference,
      };
      return null;
    }
    let renderer!: ReactTestRenderer.ReactTestRenderer;
    await ReactTestRenderer.act(async () => {
      renderer = ReactTestRenderer.create(
        <ThemeProvider>
          <Probe />
        </ThemeProvider>,
      );
    });
    return { captured, renderer };
  };

  it('switches palette and remembers the choice after a restart', async () => {
    const first = await renderProvider();
    expect(first.captured.current?.dark).toBe(false);

    await ReactTestRenderer.act(async () => {
      first.captured.current?.setPreference('dark');
    });
    expect(first.captured.current?.dark).toBe(true);
    expect(first.captured.current?.background).toBe(darkColors.background);
    await ReactTestRenderer.act(async () => {
      first.renderer.unmount();
    });

    // A fresh mount stands in for an app restart.
    const second = await renderProvider();
    expect(second.captured.current?.dark).toBe(true);

    await ReactTestRenderer.act(async () => {
      second.captured.current?.setPreference('light');
    });
    expect(second.captured.current?.background).toBe(lightColors.background);
    await expect(AsyncStorage.getItem(THEME_PREFERENCE_KEY)).resolves.toBe('light');
  });
});
