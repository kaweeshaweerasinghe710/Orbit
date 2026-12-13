/**
 * Design tokens — the single source of truth for colours, spacing,
 * typography and radii. Components must read from here (via useTheme)
 * instead of hard-coding values.
 */

const palette = {
  teal700: '#1F6F66',
  teal300: '#6CC2B5',
  tealInk: '#0E1F1C',
  mist50: '#FBFCFB',
  mist100: '#F3F5F4',
  mist200: '#E7ECEA',
  mist300: '#D3DAD7',
  slate600: '#58625F',
  slate300: '#9BA5A1',
  ink900: '#1E2523',
  chalk100: '#E3E7E5',
  night950: '#121517',
  night900: '#1A1E21',
  night800: '#23282C',
  night700: '#30373B',
  white: '#FFFFFF',
  black: '#000000',
  red700: '#B4372F',
  red300: '#F2867C',
  green700: '#2B7A4B',
  green400: '#4CC38A',
  coral600: '#C8553D',
  coral300: '#EE8A73',
  coralInk: '#2A110B',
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
  onDanger: string;
  success: string;
  favourite: string;
  onFavourite: string;
  shadow: string;
  scrim: string;
};

export const lightColors: ColorTokens = {
  primary: palette.teal700,
  onPrimary: palette.white,
  background: palette.mist100,
  surface: palette.mist50,
  surfaceAlt: palette.mist200,
  border: palette.mist300,
  text: palette.ink900,
  textMuted: palette.slate600,
  danger: palette.red700,
  onDanger: palette.white,
  success: palette.green700,
  favourite: palette.coral600,
  onFavourite: palette.white,
  shadow: palette.ink900,
  scrim: 'rgba(30, 37, 35, 0.45)',
};

export const darkColors: ColorTokens = {
  primary: palette.teal300,
 
  onPrimary: palette.tealInk,
  background: palette.night950,
  surface: palette.night900,
  surfaceAlt: palette.night800,
  border: palette.night700,
  text: palette.chalk100,
  textMuted: palette.slate300,
  danger: palette.red300,
  onDanger: palette.coralInk,
  success: palette.green400,
  favourite: palette.coral300,
  onFavourite: palette.coralInk,
  shadow: palette.black,
  scrim: 'rgba(0, 0, 0, 0.6)',
};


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
  display: { fontSize: 32, lineHeight: 38, fontWeight: '700', letterSpacing: 0.5 },
  title: { fontSize: 24, lineHeight: 30, fontWeight: '700' },
  heading: { fontSize: 18, lineHeight: 24, fontWeight: '600' },
  body: { fontSize: 15, lineHeight: 22, fontWeight: '400' },
  label: { fontSize: 14, lineHeight: 20, fontWeight: '600' },
  caption: { fontSize: 12, lineHeight: 16, fontWeight: '400' },
} as const;

export type TypographyVariant = keyof typeof typography;

export const MIN_TOUCH_TARGET = 48;

export const iconSize = {
  sm: 16,
  md: 20,
  lg: 24,
} as const;
