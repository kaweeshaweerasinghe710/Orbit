import React from 'react';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { HeaderGreeting } from '../features/auth/components/HeaderGreeting';
import { DetailsScreen } from '../features/news/screens/DetailsScreen';
import { HomeScreen } from '../features/news/screens/HomeScreen';
import type { HomeStackParamList } from './types';

const Stack = createNativeStackNavigator<HomeStackParamList>();

const renderHeaderGreeting = () => <HeaderGreeting />;

export function HomeStackNavigator() {
  return (
    <Stack.Navigator>
      <Stack.Screen
        name="Home"
        component={HomeScreen}
        options={{ title: 'Orbit', headerRight: renderHeaderGreeting }}
      />
      <Stack.Screen
        name="Details"
        component={DetailsScreen}
        options={{ title: 'Article' }}
      />
    </Stack.Navigator>
  );
}
