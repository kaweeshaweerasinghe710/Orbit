import React from 'react';
import { StyleSheet, View } from 'react-native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { ThemeToggleButton } from '../components';
import { HeaderGreeting } from '../features/auth/components/HeaderGreeting';
import { LogoutButton } from '../features/auth/components/LogoutButton';
import { DetailsScreen } from '../features/news/screens/DetailsScreen';
import { HomeScreen } from '../features/news/screens/HomeScreen';
import type { HomeStackParamList } from './types';

const Stack = createNativeStackNavigator<HomeStackParamList>();

// The greeting replaces the "Orbit" title on the left; theme + log out sit right.
const renderHeaderGreeting = () => <HeaderGreeting />;
const renderHeaderActions = () => (
  <View style={styles.headerActions}>
    <ThemeToggleButton />
    <LogoutButton />
  </View>
);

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
          headerRight: renderHeaderActions,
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

const styles = StyleSheet.create({
  headerActions: { flexDirection: 'row', alignItems: 'center' },
});
