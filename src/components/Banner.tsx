import React from 'react';
import { StyleSheet, View } from 'react-native';
import { useTheme } from '../theme';
import { AppText } from './AppText';
import { Icon } from './Icon';

type Props = {
  message: string;
  tone?: 'error' | 'info' | 'success';
  testID?: string;
};

// Inline message box, e.g. a failed login or a registration notice
export function Banner({ message, tone = 'info', testID }: Props) {
  const theme = useTheme();
  const color = {
    error: theme.colors.danger,
    info: theme.colors.primary,
    success: theme.colors.success,
  }[tone];
  const icon = { error: 'alert-circle', info: 'info', success: 'check-circle' } as const;

  return (
    <View
      testID={testID}
      accessibilityRole="alert"
      style={[
        styles.row,
        {
          borderColor: color,
          borderRadius: theme.radius.md,
          padding: theme.spacing.md,
          gap: theme.spacing.sm,
          backgroundColor: theme.colors.surface,
        },
      ]}
    >
      <Icon name={icon[tone]} color={color} />
      <AppText style={styles.text}>{message}</AppText>
    </View>
  );
}

const styles = StyleSheet.create({
  row: { flexDirection: 'row', alignItems: 'flex-start', borderWidth: 1 },
  text: { flex: 1 },
});
