import React from 'react';
import { ActivityIndicator, StyleSheet, View } from 'react-native';
import { useTheme } from '../theme';
import { AppText } from './AppText';

type Props = { message?: string; testID?: string };


export function LoadingView({ message = 'Loading…', testID }: Props) {
  const theme = useTheme();
  return (
    <View
      testID={testID}
      style={[styles.container, { gap: theme.spacing.md }]}
      accessibilityLabel={message}
      accessibilityLiveRegion="polite"
    >
      <ActivityIndicator size="large" color={theme.colors.primary} />
      <AppText muted>{message}</AppText>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, alignItems: 'center', justifyContent: 'center' },
});
