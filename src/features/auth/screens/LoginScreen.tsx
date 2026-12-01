import React, { useState } from 'react';
import { zodResolver } from '@hookform/resolvers/zod';
import { useForm } from 'react-hook-form';
import { Banner, Button, FormField } from '../../../components';
import type { AuthStackScreenProps } from '../../../navigation/types';
import { useAppDispatch } from '../../../store/hooks';
import { AuthLayout } from '../components/AuthLayout';
import { login } from '../store/authThunks';
import { LoginFormValues, loginSchema } from '../validation/authSchemas';

export function LoginScreen({ navigation, route }: AuthStackScreenProps<'Login'>) {
  const dispatch = useAppDispatch();
  const [submitError, setSubmitError] = useState<string | null>(null);
  const registeredUsername = route.params?.registeredUsername;

  const {
    control,
    handleSubmit,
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

  return (
    <AuthLayout
      fullScreen
      title="Welcome to Orbit"
      subtitle="Sign in to explore the latest space news."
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
      <Button
        title="Create an account"
        variant="outline"
        disabled={isSubmitting}
        onPress={() => navigation.navigate('Register')}
      />
    </AuthLayout>
  );
}
