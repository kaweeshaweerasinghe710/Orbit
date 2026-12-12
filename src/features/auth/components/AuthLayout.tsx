import React from 'react';
import {
  KeyboardAvoidingView,
  Platform,
  ScrollView,
  StyleSheet,
  View,
} from 'react-native';
import { AppText, OrbitLogo, Screen, ThemeToggleButton } from '../../../components';
import { useTheme } from '../../../theme';

type Props = {
  title: string;
  subtitle: string;
  children: React.ReactNode;

  footer?: React.ReactNode;

  fullScreen?: boolean;
};


export function AuthLayout({ title, subtitle, children, footer, fullScreen }: Props) {
  const theme = useTheme();
  return (
    <Screen edges={fullScreen ? ['top', 'bottom', 'left', 'right'] : ['bottom', 'left', 'right']}>
      <KeyboardAvoidingView
        style={styles.flex}
        behavior={Platform.OS === 'ios' ? 'padding' : undefined}
      >
        {fullScreen ? (
          // Auth screens have no header, so the theme toggle floats top-right.
          <View style={[styles.toggle, { top: theme.spacing.sm, right: theme.spacing.sm }]}>
            <ThemeToggleButton />
          </View>
        ) : null}
        <ScrollView
          contentContainerStyle={[styles.content, { padding: theme.spacing.xl }]}
          keyboardShouldPersistTaps="handled"
        >
          <View style={[styles.inner, { gap: theme.spacing.xl }]}>
            <View style={[styles.center, { gap: theme.spacing.sm }]}>
              <OrbitLogo size={72} />
              <AppText
                variant="caption"
                color={theme.colors.primary}
                style={[styles.brand, { marginBottom: theme.spacing.xs }]}
              >
                ORBIT
              </AppText>
              <AppText variant="title" accessibilityRole="header" style={styles.centerText}>
                {title}
              </AppText>
              <AppText muted style={styles.centerText}>
                {subtitle}
              </AppText>
            </View>

            <View
              style={[
                styles.card,
                {
                  backgroundColor: theme.colors.surface,
                  borderColor: theme.colors.border,
                  borderRadius: theme.radius.lg,
                  padding: theme.spacing.xl,
                  gap: theme.spacing.lg,
                  shadowColor: theme.colors.shadow,
                },
              ]}
            >
              {children}
            </View>

            {footer ? <View style={{ gap: theme.spacing.md }}>{footer}</View> : null}
          </View>
        </ScrollView>
      </KeyboardAvoidingView>
    </Screen>
  );
}

const styles = StyleSheet.create({
  flex: { flex: 1 },
  content: { flexGrow: 1, justifyContent: 'center', alignItems: 'center' },
  inner: { width: '100%', maxWidth: 440 },
  center: { alignItems: 'center' },
  centerText: { textAlign: 'center' },
  brand: { letterSpacing: 4, fontWeight: '700' },
  toggle: { position: 'absolute', zIndex: 1 },
  card: {
    borderWidth: StyleSheet.hairlineWidth,
    shadowOpacity: 0.08,
    shadowRadius: 16,
    shadowOffset: { width: 0, height: 6 },
    elevation: 2,
  },
});
