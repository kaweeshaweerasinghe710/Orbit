import React, { ComponentProps } from 'react';
import { Feather } from '@react-native-vector-icons/feather/static';
import { useTheme } from '../theme';

export type IconName = ComponentProps<typeof Feather>['name'];

type Props = {
  name: IconName;
  size?: number;
  color?: string;
};

/** The only icon component in the app — every icon is a Feather icon. */
export function Icon({ name, size, color }: Props) {
  const theme = useTheme();
  return (
    <Feather
      name={name}
      size={size ?? theme.iconSize.md}
      color={color ?? theme.colors.text}
    />
  );
}
