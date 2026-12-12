import React from 'react';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { ThemeToggleButton } from '../components';
import { HeaderGreeting } from '../features/auth/components/HeaderGreeting';
import { DetailsScreen } from '../features/news/screens/DetailsScreen';
import { HomeScreen } from '../features/news/screens/HomeScreen';
import type { HomeStackParamList } from './types';

const Stack = createNativeStackNavigator<HomeStackParamList>();

// The greeting replaces the "Orbit" title on the left; the theme toggle sits right.
const renderHeaderGreeting = () => <HeaderGreeting />;
const renderThemeToggle = () => <ThemeToggleButton />;

export function HomeStackNavigator() {
  return (
    <Stack.Navigator>
      <Stack.Screen
        name="Home"
        component={HomeScreen}
        options={{
          // Still used as the back-button label and accessibility name.
          title: 'Orbit',
          headerTitle: renderHeaderGreeting,
          headerTitleAlign: 'left',
          headerRight: renderThemeToggle,
        }}
      />
      <Stack.Screen
        name="Details"
        component={DetailsScreen}
        options={{ title: 'Article' }}
      />
    </Stack.Navigator>
  );
}
