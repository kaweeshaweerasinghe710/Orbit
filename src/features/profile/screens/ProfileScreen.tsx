import React from 'react';
import { StyleSheet, View } from 'react-native';
import { AppText, Button, Icon, Screen } from '../../../components';
import { selectCurrentUser, signedOut } from '../../auth/store/authSlice';
import type { MainTabScreenProps } from '../../../navigation/types';
import { useAppDispatch, useAppSelector } from '../../../store/hooks';
import { useTheme } from '../../../theme';

export function ProfileScreen(_props: MainTabScreenProps<'ProfileTab'>) {
  const theme = useTheme();
  const dispatch = useAppDispatch();
  const user = useAppSelector(selectCurrentUser);

  return (
    <Screen>
      <View style={[styles.container, { padding: theme.spacing.xl, gap: theme.spacing.md }]}>
        <Icon name="user" size={48} color={theme.colors.primary} />
        <AppText variant="title">
          {user ? `${user.firstName} ${user.lastName}` : 'Guest'}
        </AppText>
        {user ? <AppText muted>{user.email}</AppText> : null}
        <Button
          title="Log out"
          icon="log-out"
          variant="outline"
          onPress={() => dispatch(signedOut())}
        />
      </View>
    </Screen>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, alignItems: 'center', justifyContent: 'center' },
});
