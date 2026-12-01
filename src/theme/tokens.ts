/**
 * Design tokens — the single source of truth for colours, spacing,
 * typography and radii. Components must read from here (via useTheme)
 * instead of hard-coding values.
 */

const palette = {
  indigo500: '#5B5BD6',
  indigo400: '#7C7CF0',
  space900: '#0B1020',
  space800: '#121933',
  space700: '#1C2547',
  space600: '#2A3560',
  grey50: '#F7F8FC',
  grey100: '#EEF0F7',
  grey300: '#C9CEDD',
  grey500: '#7A819A',
  grey700: '#3D4357',
  grey900: '#151826',
  white: '#FFFFFF',
  red500: '#E5484D',
  red400: '#FF6369',
  green500: '#30A46C',
  amber500: '#F5A524',
} as const;

export type ColorTokens = {
  primary: string;
  onPrimary: string;
  background: string;
  surface: string;
  surfaceAlt: string;
  border: string;
  text: string;
  textMuted: string;
  danger: string;
  success: string;
  favourite: string;
};

export const lightColors: ColorTokens = {
  primary: palette.indigo500,
  onPrimary: palette.white,
  background: palette.grey50,
  surface: palette.white,
  surfaceAlt: palette.grey100,
  border: palette.grey300,
  text: palette.grey900,
  textMuted: palette.grey500,
  danger: palette.red500,
  success: palette.green500,
  favourite: palette.amber500,
};

export const darkColors: ColorTokens = {
  primary: palette.indigo400,
  onPrimary: palette.white,
  background: palette.space900,
  surface: palette.space800,
  surfaceAlt: palette.space700,
  border: palette.space600,
  text: palette.grey50,
  textMuted: palette.grey300,
  danger: palette.red400,
  success: palette.green500,
  favourite: palette.amber500,
};

/** 4-pt spacing scale. */
export const spacing = {
  xxs: 2,
  xs: 4,
  sm: 8,
  md: 12,
  lg: 16,
  xl: 24,
  xxl: 32,
} as const;

export const radius = {
  sm: 6,
  md: 12,
  lg: 20,
  pill: 999,
} as const;

export const typography = {
  title: { fontSize: 24, lineHeight: 30, fontWeight: '700' },
  heading: { fontSize: 18, lineHeight: 24, fontWeight: '600' },
  body: { fontSize: 15, lineHeight: 22, fontWeight: '400' },
  label: { fontSize: 14, lineHeight: 20, fontWeight: '600' },
  caption: { fontSize: 12, lineHeight: 16, fontWeight: '400' },
} as const;

export type TypographyVariant = keyof typeof typography;

/** Minimum touch target (Android 48dp ≥ iOS 44pt). */
export const MIN_TOUCH_TARGET = 48;

export const iconSize = {
  sm: 16,
  md: 20,
  lg: 24,
} as const;
