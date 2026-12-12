import React from 'react';
import { StyleSheet, View } from 'react-native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { ThemeToggleButton } from '../components';
import { HeaderGreeting } from '../features/auth/components/HeaderGreeting';
import { DetailsScreen } from '../features/news/screens/DetailsScreen';
import { HomeScreen } from '../features/news/screens/HomeScreen';
import type { HomeStackParamList } from './types';

const Stack = createNativeStackNavigator<HomeStackParamList>();

const renderHomeHeaderRight = () => (
  <View style={styles.headerRight}>
    <ThemeToggleButton />
    <HeaderGreeting />
  </View>
);

export function HomeStackNavigator() {
  return (
    <Stack.Navigator>
      <Stack.Screen
        name="Home"
        component={HomeScreen}
        options={{ title: 'Orbit', headerRight: renderHomeHeaderRight }}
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
  headerRight: { flexDirection: 'row', alignItems: 'center' },
});
