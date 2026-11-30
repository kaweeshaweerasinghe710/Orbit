import React from 'react';
import { StyleSheet, View } from 'react-native';
import { AppText, Button, Screen } from '../../../components';
import type { AuthStackScreenProps } from '../../../navigation/types';
import { useTheme } from '../../../theme';

/** Placeholder — replaced by the validated registration form in the auth step. */
export function RegisterScreen({ navigation }: AuthStackScreenProps<'Register'>) {
  const theme = useTheme();
  return (
    <Screen>
      <View style={[styles.container, { padding: theme.spacing.xl, gap: theme.spacing.md }]}>
        <AppText variant="title">Register</AppText>
        <AppText muted>The registration form arrives in the auth step.</AppText>
        <Button
          title="Back to login"
          variant="outline"
          onPress={() => navigation.goBack()}
        />
      </View>
    </Screen>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, justifyContent: 'center' },
});
