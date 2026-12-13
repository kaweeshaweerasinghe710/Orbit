import React from 'react';
import {
  KeyboardAvoidingView,
  Platform,
  Pressable,
  ScrollView,
  StyleSheet,
  useWindowDimensions,
  View,
} from 'react-native';
import { useNavigation } from '@react-navigation/native';
import type { NativeStackNavigationProp } from '@react-navigation/native-stack';
import {
  AppText,
  Icon,
  OrbitLogo,
  Screen,
  Starfield,
  ThemeToggleButton,
} from '../../../components';
import type { AuthStackParamList } from '../../../navigation/types';
import { useTheme } from '../../../theme';

type Props = {
  title: string;
  subtitle: string;
  children: React.ReactNode;
  footer?: React.ReactNode;
};

const PERKS = [
  'An endless feed of launches, missions and discoveries',
  'Favourites that are still there after a restart',
  'Calm light and dark themes',
];

const SPLIT_LAYOUT_MIN = 900;


export function AuthLayout({ title, subtitle, children, footer }: Props) {
  const theme = useTheme();
  const navigation = useNavigation<NativeStackNavigationProp<AuthStackParamList>>();
  const { width } = useWindowDimensions();
  const split = width >= SPLIT_LAYOUT_MIN;

  // After a web refresh on /login there is no history, so fall back to the landing page.
  const goBack = () =>
    navigation.canGoBack() ? navigation.goBack() : navigation.navigate('Welcome');

  const topBar = (
    <View style={[styles.topBar, { paddingVertical: theme.spacing.sm }]}>
      <Pressable
        onPress={goBack}
        role="button"
        aria-label="Back"
        testID="auth-back"
        hitSlop={4}
        style={({ pressed }) => [
          styles.row,
          {
            minHeight: theme.minTouchTarget,
            minWidth: theme.minTouchTarget,
            gap: theme.spacing.sm,
            opacity: pressed ? 0.6 : 1,
          },
        ]}
      >
        <Icon name="arrow-left" color={theme.colors.text} />
        <OrbitLogo size={28} />
        <AppText variant="heading">Orbit</AppText>
      </Pressable>
      <ThemeToggleButton />
    </View>
  );

  const form = (
    <View style={[styles.form, { gap: theme.spacing.xl }]}>
      <View style={[split ? null : styles.center, { gap: theme.spacing.sm }]}>
        {split ? null : <OrbitLogo size={64} animated />}
        <AppText
          variant="title"
          accessibilityRole="header"
          style={split ? null : styles.centerText}
        >
          {title}
        </AppText>
        <AppText muted style={split ? null : styles.centerText}>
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
  );

  return (
    <Screen edges={['top', 'bottom', 'left', 'right']}>
      <KeyboardAvoidingView
        style={styles.flex}
        behavior={Platform.OS === 'ios' ? 'padding' : undefined}
      >
        {split ? (
          <View style={[styles.flex, styles.row, styles.stretch]}>
            {/* Brand panel */}
            <View
              style={[
                styles.panel,
                { backgroundColor: theme.colors.surfaceAlt, padding: theme.spacing.xxl },
              ]}
            >
              <Starfield count={40} />
              <View
                pointerEvents="none"
                style={[styles.glow, { backgroundColor: theme.colors.primary }]}
              />
              <View style={[styles.panelInner, { gap: theme.spacing.lg }]}>
                <View style={styles.orbitFrame}>
                  <View style={[styles.ring, styles.ringOuter, { borderColor: theme.colors.border }]} />
                  <View style={[styles.ring, styles.ringInner, { borderColor: theme.colors.border }]} />
                  <OrbitLogo size={88} animated />
                </View>
                <AppText variant="display">
                  Your daily launchpad for{' '}
                  <AppText variant="display" color={theme.colors.primary}>
                    space news
                  </AppText>
                </AppText>
                <View style={{ gap: theme.spacing.md }}>
                  {PERKS.map(perk => (
                    <View key={perk} style={[styles.row, { gap: theme.spacing.sm }]}>
                      <Icon
                        name="check-circle"
                        size={theme.iconSize.sm}
                        color={theme.colors.success}
                      />
                      <AppText muted style={styles.flexShrink}>
                        {perk}
                      </AppText>
                    </View>
                  ))}
                </View>
              </View>
            </View>

            <ScrollView
              style={styles.flex}
              contentContainerStyle={[styles.scroll, { padding: theme.spacing.xl }]}
              keyboardShouldPersistTaps="handled"
            >
              {topBar}
              <View
                style={[
                  styles.flex,
                  styles.center,
                  styles.justify,
                  { paddingVertical: theme.spacing.xl },
                ]}
              >
                {form}
              </View>
            </ScrollView>
          </View>
        ) : (
          <ScrollView
            contentContainerStyle={[styles.scroll, { padding: theme.spacing.xl }]}
            keyboardShouldPersistTaps="handled"
          >
            <Starfield count={28} />
            {topBar}
            <View
              style={[
                styles.flex,
                styles.center,
                styles.justify,
                { paddingVertical: theme.spacing.lg },
              ]}
            >
              {form}
            </View>
          </ScrollView>
        )}
      </KeyboardAvoidingView>
    </Screen>
  );
}

const styles = StyleSheet.create({
  flex: { flex: 1 },
  flexShrink: { flexShrink: 1 },
  row: { flexDirection: 'row', alignItems: 'center' },
  stretch: { alignItems: 'stretch' },
  center: { alignItems: 'center' },
  justify: { justifyContent: 'center' },
  centerText: { textAlign: 'center' },
  scroll: { flexGrow: 1 },
  topBar: {
    width: '100%',
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  form: { width: '100%', maxWidth: 420 },
  panel: { width: '46%', maxWidth: 640, overflow: 'hidden', justifyContent: 'center' },
  panelInner: { maxWidth: 460, alignSelf: 'center' },
  glow: {
    position: 'absolute',
    width: 640,
    height: 640,
    top: -260,
    left: -220,
    borderRadius: 9999,
    opacity: 0.1,
  },
  orbitFrame: {
    width: 128,
    aspectRatio: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
  ring: { position: 'absolute', borderWidth: 1, borderRadius: 9999 },
  ringOuter: { width: '100%', height: '100%' },
  ringInner: { width: '78%', height: '78%' },
  card: {
    borderWidth: StyleSheet.hairlineWidth,
    shadowOpacity: 0.08,
    shadowRadius: 16,
    shadowOffset: { width: 0, height: 6 },
    elevation: 2,
  },
});
