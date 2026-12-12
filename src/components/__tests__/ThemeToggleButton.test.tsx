import React from 'react';
import ReactTestRenderer from 'react-test-renderer';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { ThemeProvider } from '../../theme';
import { THEME_PREFERENCE_KEY } from '../../theme/themePreference';
import { ThemeToggleButton } from '../ThemeToggleButton';

beforeEach(async () => {
  await AsyncStorage.clear();
});

const renderToggle = async () => {
  let renderer!: ReactTestRenderer.ReactTestRenderer;
  await ReactTestRenderer.act(async () => {
    renderer = ReactTestRenderer.create(
      <ThemeProvider>
        <ThemeToggleButton />
      </ThemeProvider>,
    );
  });
  const button = () => renderer.root.findByProps({ testID: 'theme-toggle' });
  return { button };
};

it('flips light ↔ dark on each tap and persists the choice', async () => {
  // The Jest environment reports a light device scheme.
  const { button } = await renderToggle();
  expect(button().props['aria-label']).toBe('Switch to dark theme');

  await ReactTestRenderer.act(async () => {
    button().props.onPress();
  });
  expect(button().props['aria-label']).toBe('Switch to light theme');
  await expect(AsyncStorage.getItem(THEME_PREFERENCE_KEY)).resolves.toBe('dark');

  await ReactTestRenderer.act(async () => {
    button().props.onPress();
  });
  expect(button().props['aria-label']).toBe('Switch to dark theme');
  await expect(AsyncStorage.getItem(THEME_PREFERENCE_KEY)).resolves.toBe('light');
});
