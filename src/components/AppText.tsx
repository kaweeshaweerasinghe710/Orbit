import React from 'react';
import { Text, TextProps } from 'react-native';
import { TypographyVariant, useTheme } from '../theme';

type Props = TextProps & {
  variant?: TypographyVariant;
  muted?: boolean;
  color?: string;
};

/** Text that always uses a typography token and a theme colour. */
export function AppText({
  variant = 'body',
  muted = false,
  color,
  style,
  ...rest
}: Props) {
  const theme = useTheme();
  return (
    <Text
      {...rest}
      style={[
        theme.typography[variant],
        { color: color ?? (muted ? theme.colors.textMuted : theme.colors.text) },
        style,
      ]}
    />
  );
}
