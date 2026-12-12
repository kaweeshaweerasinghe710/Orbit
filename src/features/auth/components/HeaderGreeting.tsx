import React from 'react';
import { StyleSheet, View } from 'react-native';
import { AppText } from '../../../components';
import { useAppSelector } from '../../../store/hooks';
import { useTheme } from '../../../theme';
import { selectGreetingName } from '../../profile/store/profileSlice';
import { selectCurrentUser } from '../store/authSlice';
import { Avatar } from './Avatar';


export function HeaderGreeting() {
  const theme = useTheme();
  const user = useAppSelector(selectCurrentUser);
  
  const name = useAppSelector(selectGreetingName);
  if (!user) {
    return null;
  }
  return (
    <View
      style={[styles.row, { gap: theme.spacing.md }]}
      accessible
      accessibilityLabel={`Signed in as ${name}`}
    >
      <Avatar user={user} size={36} />
      <AppText variant="heading" numberOfLines={1} testID="header-greeting">
        Hi, {name}
      </AppText>
    </View>
  );
}

const styles = StyleSheet.create({
  row: { flexDirection: 'row', alignItems: 'center' },
});
