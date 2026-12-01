import React, { useEffect, useMemo } from 'react';
import { ActivityIndicator, StyleSheet, View } from 'react-native';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { selectAuthStatus } from '../features/auth/store/authSlice';
import { restoreSession } from '../features/auth/store/authThunks';
import { useAppDispatch, useAppSelector } from '../store/hooks';
import { useTheme } from '../theme';
import { AuthNavigator } from './AuthNavigator';
import { MainTabNavigator } from './MainTabNavigator';
import { toNavigationTheme } from './navigationTheme';
import type { RootStackParamList } from './types';

const Stack = createNativeStackNavigator<RootStackParamList>();

/**
 * Auth flow: only one branch is ever mounted. Signing in or out swaps the
 * whole tree, so the user can't navigate "back" into the other flow.
 */
export function RootNavigator() {
  const theme = useTheme();
  const dispatch = useAppDispatch();
  const navigationTheme = useMemo(() => toNavigationTheme(theme), [theme]);
  const status = useAppSelector(selectAuthStatus);

  useEffect(() => {
    dispatch(restoreSession());
  }, [dispatch]);

  if (status === 'restoring') {
    return (
      <View
        style={[styles.splash, { backgroundColor: theme.colors.background }]}
        accessibilityLabel="Loading"
      >
        <ActivityIndicator size="large" color={theme.colors.primary} />
      </View>
    );
  }

  return (
    <NavigationContainer theme={navigationTheme}>
      <Stack.Navigator screenOptions={{ headerShown: false }}>
        {status === 'authenticated' ? (
          <Stack.Screen name="Main" component={MainTabNavigator} />
        ) : (
          <Stack.Screen
            name="Auth"
            component={AuthNavigator}
            options={{ animationTypeForReplace: 'pop' }}
          />
        )}
      </Stack.Navigator>
    </NavigationContainer>
  );
}

const styles = StyleSheet.create({
  splash: { flex: 1, alignItems: 'center', justifyContent: 'center' },
});
