import React, { useEffect, useMemo, useState } from 'react';
import { SplashScreen } from '../components';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { selectAuthStatus } from '../features/auth/store/authSlice';
import { restoreSession } from '../features/auth/store/authThunks';
import { useAppDispatch, useAppSelector } from '../store/hooks';
import { useTheme } from '../theme';
import { AuthNavigator } from './AuthNavigator';
import { MainTabNavigator } from './MainTabNavigator';
import { formatDocumentTitle, linking } from './linking';
import { toNavigationTheme } from './navigationTheme';
import type { RootStackParamList } from './types';

const Stack = createNativeStackNavigator<RootStackParamList>();

export const SPLASH_MIN_MS = 900;


export function RootNavigator() {
  const theme = useTheme();
  const dispatch = useAppDispatch();
  const navigationTheme = useMemo(() => toNavigationTheme(theme), [theme]);
  const status = useAppSelector(selectAuthStatus);

  // Keep the splash up briefly even when restoring is instant, so it
  // reads as a launch screen rather than a flicker.
  const [minSplashDone, setMinSplashDone] = useState(false);

  useEffect(() => {
    dispatch(restoreSession());
    const timer = setTimeout(() => setMinSplashDone(true), SPLASH_MIN_MS);
    return () => clearTimeout(timer);
  }, [dispatch]);

  if (status === 'restoring' || !minSplashDone) {
    return <SplashScreen />;
  }

  return (
    <NavigationContainer
      theme={navigationTheme}
      linking={linking}
      documentTitle={{ formatter: formatDocumentTitle }}
    >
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
