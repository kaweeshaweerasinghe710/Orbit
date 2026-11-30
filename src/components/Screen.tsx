import React from 'react';
import { StyleProp, StyleSheet, ViewStyle } from 'react-native';
import { Edge, SafeAreaView } from 'react-native-safe-area-context';
import { useTheme } from '../theme';

type Props = {
  children: React.ReactNode;
  style?: StyleProp<ViewStyle>;
  /** Navigators draw their own header/tab bar, so screens usually skip those edges. */
  edges?: Edge[];
};

/** Root container for every screen: safe-area aware, themed background. */
export function Screen({ children, style, edges = ['left', 'right'] }: Props) {
  const theme = useTheme();
  return (
    <SafeAreaView
      edges={edges}
      style={[
        styles.flex,
        { backgroundColor: theme.colors.background },
        style,
      ]}
    >
      {children}
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  flex: { flex: 1 },
});
