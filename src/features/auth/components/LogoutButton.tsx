import React from 'react';
import { Pressable, StyleSheet } from 'react-native';
import { Icon } from '../../../components';
import { useTheme } from '../../../theme';
import { useLogoutConfirmation } from '../hooks/useLogoutConfirmation';
export function LogoutButton() {
  const theme = useTheme();
  const { requestLogout, dialog } = useLogoutConfirmation();

  return (
    <>
      <Pressable
        testID="header-logout"
        onPress={requestLogout}
        role="button"
        aria-label="Log out"
        hitSlop={theme.spacing.xs}
        style={({ pressed }) => [
          styles.button,
          {
            width: theme.minTouchTarget,
            height: theme.minTouchTarget,
            borderRadius: theme.radius.pill,
            opacity: pressed ? 0.6 : 1,
          },
        ]}
      >
        <Icon name="log-out" color={theme.colors.danger} />
      </Pressable>
      {dialog}
    </>
  );
}

const styles = StyleSheet.create({
  button: { alignItems: 'center', justifyContent: 'center' },
});
