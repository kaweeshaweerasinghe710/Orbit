import React from 'react';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { ThemeToggleButton } from '../components';
import { FavouritesScreen } from '../features/favourites/screens/FavouritesScreen';
import { DetailsScreen } from '../features/news/screens/DetailsScreen';
import type { FavouritesStackParamList } from './types';

const Stack = createNativeStackNavigator<FavouritesStackParamList>();

const renderThemeToggle = () => <ThemeToggleButton />;

export function FavouritesStackNavigator() {
  return (
    <Stack.Navigator>
      <Stack.Screen
        name="Favourites"
        component={FavouritesScreen}
        options={{ title: 'Favourites', headerRight: renderThemeToggle }}
      />
      <Stack.Screen
        name="Details"
        component={DetailsScreen}
        options={{ title: 'Article' }}
      />
    </Stack.Navigator>
  );
}
