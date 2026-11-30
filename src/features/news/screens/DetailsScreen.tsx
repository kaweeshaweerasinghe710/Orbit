import React from 'react';
import { StyleSheet, View } from 'react-native';
import { AppText, Screen } from '../../../components';
import type { DetailsScreenProps } from '../../../navigation/types';
import { useTheme } from '../../../theme';


export function DetailsScreen({ route }: DetailsScreenProps) {
  const theme = useTheme();
  const { id } = route.params;
  return (
    <Screen>
      <View style={[styles.container, { padding: theme.spacing.xl }]}>
        <AppText variant="heading">Article ID: {id}</AppText>
      </View>
    </Screen>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, justifyContent: 'center' },
});
