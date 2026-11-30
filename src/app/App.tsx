import React from 'react';
import { StatusBar, StyleSheet, View } from 'react-native';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import { AppText, Icon, Screen } from '../components';
import { ThemeProvider, useTheme } from '../theme';

/**
 * Temporary root content. Replaced by the navigation tree in the
 * navigation step; kept minimal so the theme and icons can be verified.
 */
function AppContent() {
  const theme = useTheme();
  return (
    <Screen edges={['top', 'bottom', 'left', 'right']}>
      <StatusBar barStyle={theme.dark ? 'light-content' : 'dark-content'} />
      <View style={[styles.center, { gap: theme.spacing.md }]}>
        <Icon name="globe" size={48} color={theme.colors.primary} />
        <AppText variant="title">Orbit</AppText>
        <AppText muted>Space news, one scroll at a time.</AppText>
      </View>
    </Screen>
  );
}

export default function App() {
  return (
    <SafeAreaProvider>
      <ThemeProvider>
        <AppContent />
      </ThemeProvider>
    </SafeAreaProvider>
  );
}

const styles = StyleSheet.create({
  center: { flex: 1, alignItems: 'center', justifyContent: 'center' },
});
