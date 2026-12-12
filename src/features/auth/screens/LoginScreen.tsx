import React, { useState } from 'react';
import { Pressable, StyleSheet, View } from 'react-native';
import { zodResolver } from '@hookform/resolvers/zod';
import { useForm } from 'react-hook-form';
import { AppText, Banner, Button, FormField, Icon } from '../../../components';
import type { AuthStackScreenProps } from '../../../navigation/types';
import { useAppDispatch } from '../../../store/hooks';
import { useTheme } from '../../../theme';
import { AuthLayout } from '../components/AuthLayout';
import { login } from '../store/authThunks';
import { LoginFormValues, loginSchema } from '../validation/authSchemas';


export const DEMO_CREDENTIALS = { username: 'emilys', password: 'emilyspass' } as const;

export function LoginScreen({ navigation, route }: AuthStackScreenProps<'Login'>) {
  const theme = useTheme();
  const dispatch = useAppDispatch();
  const [submitError, setSubmitError] = useState<string | null>(null);
  const registeredUsername = route.params?.registeredUsername;

  const {
    control,
    handleSubmit,
    setValue,
    formState: { isSubmitting },
  } = useForm<LoginFormValues>({
    resolver: zodResolver(loginSchema),
    defaultValues: { username: '', password: '' },
    mode: 'onTouched',
  });

  const onSubmit = async (values: LoginFormValues) => {
    setSubmitError(null);
    const result = await dispatch(login(values));
    // On success the navigator swaps to the main tabs automatically.
    if (login.rejected.match(result)) {
      setSubmitError(result.payload ?? 'Login failed. Please try again.');
    }
  };

  const fillDemoAccount = () => {
    setSubmitError(null);
    setValue('username', DEMO_CREDENTIALS.username, { shouldValidate: true });
    setValue('password', DEMO_CREDENTIALS.password, { shouldValidate: true });
  };

  return (
    <AuthLayout
      title="Welcome back"
      subtitle="Sign in to catch up on today's space news."
      footer={
        <>
          <View style={[styles.divider, { gap: theme.spacing.md }]}>
            <View style={[styles.line, { backgroundColor: theme.colors.border }]} />
            <AppText variant="caption" muted>
              New to Orbit?
            </AppText>
            <View style={[styles.line, { backgroundColor: theme.colors.border }]} />
          </View>
          <Button
            title="Create an account"
            icon="user-plus"
            variant="outline"
            disabled={isSubmitting}
            onPress={() => navigation.navigate('Register')}
            testID="login-register"
          />
          <AppText variant="caption" muted style={styles.centerText}>
            News from Spaceflight News API · Accounts by DummyJSON
          </AppText>
        </>
      }
    >
      {registeredUsername ? (
        <Banner
          tone="success"
          message={`Account "${registeredUsername}" created. DummyJSON is a mock API and doesn't save new users, so sign in with a demo account (emilys / emilyspass).`}
        />
      ) : null}
      {submitError ? (
        <Banner tone="error" message={submitError} testID="login-error" />
      ) : null}

      <FormField
        control={control}
        name="username"
        label="Username"
        icon="user"
        placeholder="e.g. emilys"
        textContentType="username"
        autoComplete="username"
        returnKeyType="next"
        testID="login-username"
      />
      <FormField
        control={control}
        name="password"
        label="Password"
        icon="lock"
        password
        placeholder="Your password"
        textContentType="password"
        autoComplete="password"
        returnKeyType="go"
        onSubmitEditing={() => handleSubmit(onSubmit)()}
        testID="login-password"
      />

      <Button
        title="Sign in"
        icon="log-in"
        loading={isSubmitting}
        onPress={handleSubmit(onSubmit)}
        testID="login-submit"
      />
      <Pressable
        onPress={fillDemoAccount}
        disabled={isSubmitting}
        role="button"
        aria-label="Fill in the demo account"
        testID="login-demo"
        style={({ pressed }) => [
          styles.demo,
          { minHeight: theme.minTouchTarget, gap: theme.spacing.xs, opacity: pressed ? 0.6 : 1 },
        ]}
      >
        <Icon name="zap" size={theme.iconSize.sm} color={theme.colors.primary} />
        <AppText variant="label" color={theme.colors.primary}>
          Just exploring? Use the demo account
        </AppText>
      </Pressable>
    </AuthLayout>
  );
}

const styles = StyleSheet.create({
  demo: { flexDirection: 'row', alignItems: 'center', justifyContent: 'center' },
  divider: { flexDirection: 'row', alignItems: 'center' },
  line: { flex: 1, height: StyleSheet.hairlineWidth },
  centerText: { textAlign: 'center' },
});
