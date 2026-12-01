import React from 'react';
import { StyleSheet, View } from 'react-native';
import { AppText } from '../../../components';
import { useAppSelector } from '../../../store/hooks';
import { useTheme } from '../../../theme';
import { selectCurrentUser } from '../store/authSlice';
import { Avatar } from './Avatar';

/** "Hi, Emily" + avatar, shown in the Home header. */
export function HeaderGreeting() {
  const theme = useTheme();
  const user = useAppSelector(selectCurrentUser);
  if (!user) {
    return null;
  }
  return (
    <View
      style={[styles.row, { gap: theme.spacing.sm }]}
      accessible
      accessibilityLabel={`Signed in as ${user.firstName} ${user.lastName}`}
    >
      <AppText variant="label" testID="header-greeting">
        Hi, {user.firstName}
      </AppText>
      <Avatar user={user} size={32} />
    </View>
  );
}

const styles = StyleSheet.create({
  row: { flexDirection: 'row', alignItems: 'center' },
});
