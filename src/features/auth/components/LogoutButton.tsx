import React, { useCallback, useState } from 'react';
import {
  ActivityIndicator,
  Alert,
  Platform,
  Pressable,
  StyleSheet,
} from 'react-native';
import { Icon } from '../../../components';
import { useAppDispatch } from '../../../store/hooks';
import { useTheme } from '../../../theme';
import { logout } from '../store/authThunks';

const TITLE = 'Log out?';
const MESSAGE = 'You will need to sign in again to see your favourites.';


function confirmLogout(onConfirm: () => void) {
  if (Platform.OS === 'web') {
    const { confirm } = globalThis as unknown as {
      confirm: (message: string) => boolean;
    };
    if (confirm(`${TITLE}\n\n${MESSAGE}`)) {
      onConfirm();
    }
    return;
  }
  Alert.alert(TITLE, MESSAGE, [
    { text: 'Cancel', style: 'cancel' },
    { text: 'Log out', style: 'destructive', onPress: onConfirm },
  ]);
}

export function LogoutButton() {
  const theme = useTheme();
  const dispatch = useAppDispatch();
  const [loggingOut, setLoggingOut] = useState(false);

  const onPress = useCallback(() => {
    confirmLogout(() => {
      setLoggingOut(true);
      dispatch(logout());
    });
  }, [dispatch]);

  return (
    <Pressable
      testID="header-logout"
      onPress={onPress}
      disabled={loggingOut}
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
      {loggingOut ? (
        <ActivityIndicator color={theme.colors.danger} />
      ) : (
        <Icon name="log-out" color={theme.colors.danger} />
      )}
    </Pressable>
  );
}

const styles = StyleSheet.create({
  button: { alignItems: 'center', justifyContent: 'center' },
});
