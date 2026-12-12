import React from 'react';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { Icon, IconName, ThemeToggleButton } from '../components';
import { selectFavouriteCount } from '../features/favourites/store/favouritesSlice';
import { ProfileScreen } from '../features/profile/screens/ProfileScreen';
import { useAppSelector } from '../store/hooks';
import { FavouritesStackNavigator } from './FavouritesStackNavigator';
import { HomeStackNavigator } from './HomeStackNavigator';
import type { MainTabParamList } from './types';

const Tab = createBottomTabNavigator<MainTabParamList>();

type TabIconProps = { color: string; size: number };

const tabIcon =
  (name: IconName) =>
  ({ color, size }: TabIconProps) =>
    <Icon name={name} color={color} size={size} />;

const renderThemeToggle = () => <ThemeToggleButton />;

export function MainTabNavigator() {
  const favouriteCount = useAppSelector(selectFavouriteCount);

  return (
    <Tab.Navigator>
      <Tab.Screen
        name="HomeTab"
        component={HomeStackNavigator}
        options={{
          title: 'Home',
          headerShown: false,
          tabBarIcon: tabIcon('home'),
        }}
      />
      <Tab.Screen
        name="FavouritesTab"
        component={FavouritesStackNavigator}
        options={{
          title: 'Favourites',
          headerShown: false,
          tabBarIcon: tabIcon('heart'),
          tabBarBadge: favouriteCount > 0 ? favouriteCount : undefined,
          tabBarAccessibilityLabel: `Favourites, ${favouriteCount} saved`,
        }}
      />
      <Tab.Screen
        name="ProfileTab"
        component={ProfileScreen}
        options={{
          title: 'Profile',
          tabBarIcon: tabIcon('user'),
          headerRight: renderThemeToggle,
        }}
      />
    </Tab.Navigator>
  );
}
