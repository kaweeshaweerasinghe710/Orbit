import React from 'react';
import { zodResolver } from '@hookform/resolvers/zod';
import { useForm } from 'react-hook-form';
import { Banner, Button, FormField } from '../../../components';
import type { AuthStackScreenProps } from '../../../navigation/types';
import { getErrorMessage } from '../../../services/api/errors';
import { useRegisterMutation } from '../api/authApi';
import { AuthLayout } from '../components/AuthLayout';
import { RegisterFormValues, registerSchema } from '../validation/authSchemas';

export function RegisterScreen({ navigation }: AuthStackScreenProps<'Register'>) {
  const [register, { isLoading, error }] = useRegisterMutation();

  const { control, handleSubmit } = useForm<RegisterFormValues>({
    resolver: zodResolver(registerSchema),
    defaultValues: {
      firstName: '',
      lastName: '',
      username: '',
      email: '',
      password: '',
      confirmPassword: '',
    },
    mode: 'onTouched',
  });

  const onSubmit = async ({ confirmPassword: _, ...values }: RegisterFormValues) => {
    try {
      const user = await register(values).unwrap();
      navigation.popTo('Login', { registeredUsername: user.username });
    } catch {
      // `error` from the hook drives the banner below.
    }
  };

  return (
    <AuthLayout title="Create account" subtitle="Join Orbit to save your favourite stories.">
      {error ? <Banner tone="error" message={getErrorMessage(error)} /> : null}

      <FormField control={control} name="firstName" label="First name" autoCapitalize="words" autoComplete="given-name" testID="register-first-name" />
      <FormField control={control} name="lastName" label="Last name" autoCapitalize="words" autoComplete="family-name" testID="register-last-name" />
      <FormField control={control} name="username" label="Username" icon="user" autoComplete="username-new" testID="register-username" />
      <FormField control={control} name="email" label="Email" icon="mail" keyboardType="email-address" autoComplete="email" testID="register-email" />
      <FormField control={control} name="password" label="Password" icon="lock" password autoComplete="new-password" testID="register-password" />
      <FormField control={control} name="confirmPassword" label="Confirm password" icon="lock" password autoComplete="new-password" testID="register-confirm-password" />

      <Button
        title="Create account"
        icon="user-plus"
        loading={isLoading}
        onPress={handleSubmit(onSubmit)}
        testID="register-submit"
      />
    </AuthLayout>
  );
}
