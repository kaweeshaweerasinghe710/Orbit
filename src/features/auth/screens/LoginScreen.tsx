import React from 'react';
import { StyleSheet, View } from 'react-native';
import { AppText, Button, Screen } from '../../../components';
import type { AuthStackScreenProps } from '../../../navigation/types';
import { useAppDispatch } from '../../../store/hooks';
import { useTheme } from '../../../theme';
import { signedIn } from '../store/authSlice';


export function LoginScreen({ navigation }: AuthStackScreenProps<'Login'>) {
  const theme = useTheme();
  const dispatch = useAppDispatch();

  const continueAsDemo = () =>
    dispatch(
      signedIn({
        id: 0,
        username: 'demo',
        firstName: 'Demo',
        lastName: 'User',
        email: 'demo@orbit.app',
      }),
    );

  return (
    <Screen edges={['top', 'bottom', 'left', 'right']}>
      <View style={[styles.container, { padding: theme.spacing.xl, gap: theme.spacing.md }]}>
        <AppText variant="title">Login</AppText>
        <AppText muted>The login form arrives in the auth step.</AppText>
        <Button title="Continue (demo)" icon="log-in" onPress={continueAsDemo} />
        <Button
          title="Create an account"
          variant="outline"
          onPress={() => navigation.navigate('Register')}
        />
      </View>
    </Screen>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, justifyContent: 'center' },
});
