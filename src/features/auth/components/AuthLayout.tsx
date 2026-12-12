import React from 'react';
import {
  KeyboardAvoidingView,
  Platform,
  ScrollView,
  StyleSheet,
  View,
} from 'react-native';
import { AppText, Icon, Screen, ThemeToggleButton } from '../../../components';
import { useTheme } from '../../../theme';

type Props = {
  title: string;
  subtitle: string;
  children: React.ReactNode;
  /** Login hides the header, so it needs the top safe-area inset. */
  fullScreen?: boolean;
};

/** Shared scrollable, keyboard-aware layout for the auth forms. */
export function AuthLayout({ title, subtitle, children, fullScreen }: Props) {
  const theme = useTheme();
  return (
    <Screen edges={fullScreen ? ['top', 'bottom', 'left', 'right'] : ['bottom', 'left', 'right']}>
      <KeyboardAvoidingView
        style={styles.flex}
        behavior={Platform.OS === 'ios' ? 'padding' : undefined}
      >
        <ScrollView
          contentContainerStyle={[
            styles.content,
            { padding: theme.spacing.xl, gap: theme.spacing.lg },
          ]}
          keyboardShouldPersistTaps="handled"
        >
          {/* Caps the form width so it stays readable on tablets. */}
          <View style={[styles.inner, { gap: theme.spacing.lg }]}>
            <View style={{ gap: theme.spacing.xs }}>
              {/* Auth screens have no header, so the theme toggle sits here. */}
              <View style={styles.brandRow}>
                <Icon name="globe" size={40} color={theme.colors.primary} />
                <ThemeToggleButton />
              </View>
              <AppText variant="title">{title}</AppText>
              <AppText muted>{subtitle}</AppText>
            </View>
            {children}
          </View>
        </ScrollView>
      </KeyboardAvoidingView>
    </Screen>
  );
}

const styles = StyleSheet.create({
  flex: { flex: 1 },
  content: { flexGrow: 1, justifyContent: 'center', alignItems: 'center' },
  inner: { width: '100%', maxWidth: 480 },
  brandRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
});
