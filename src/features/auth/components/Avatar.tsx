import React, { useState } from 'react';
import { Image, StyleSheet, View } from 'react-native';
import { AppText } from '../../../components';
import { useTheme } from '../../../theme';
import type { AuthUser } from '../types';

type Props = { user: AuthUser; size?: number };

/** Profile photo, falling back to the user's initials. */
export function Avatar({ user, size = 40 }: Props) {
  const theme = useTheme();
  const [failed, setFailed] = useState(false);
  const shape = { width: size, height: size, borderRadius: size / 2 };

  if (user.image && !failed) {
    return (
      <Image
        source={{ uri: user.image }}
        style={[shape, { backgroundColor: theme.colors.surfaceAlt }]}
        onError={() => setFailed(true)}
        accessibilityIgnoresInvertColors
        accessible={false}
      />
    );
  }

  const initials = `${user.firstName[0] ?? ''}${user.lastName[0] ?? ''}`;
  return (
    <View style={[shape, styles.center, { backgroundColor: theme.colors.primary }]}>
      <AppText variant="label" color={theme.colors.onPrimary}>
        {initials.toUpperCase()}
      </AppText>
    </View>
  );
}

const styles = StyleSheet.create({
  center: { alignItems: 'center', justifyContent: 'center' },
});
