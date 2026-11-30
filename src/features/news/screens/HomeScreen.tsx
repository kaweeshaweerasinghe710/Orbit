import React from 'react';
import { StyleSheet, View } from 'react-native';
import { AppText, Button, Screen } from '../../../components';
import type { HomeStackScreenProps } from '../../../navigation/types';
import { useTheme } from '../../../theme';


export function HomeScreen({ navigation }: HomeStackScreenProps<'Home'>) {
  const theme = useTheme();
  return (
    <Screen>
      <View style={[styles.container, { padding: theme.spacing.xl, gap: theme.spacing.md }]}>
        <AppText muted>The article list arrives in the Home step.</AppText>
        <Button
          title="Open article #1"
          icon="arrow-right"
          onPress={() => navigation.navigate('Details', { id: 1 })}
        />
      </View>
    </Screen>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, justifyContent: 'center' },
});
