import React from 'react';
import { ScrollView, StyleSheet, useWindowDimensions, View } from 'react-native';
import {
  AppText,
  Button,
  Icon,
  IconName,
  OrbitLogo,
  Screen,
  ThemeToggleButton,
} from '../../../components';
import type { AuthStackScreenProps } from '../../../navigation/types';
import { useTheme } from '../../../theme';

const FEATURES: { icon: IconName; title: string; body: string }[] = [
  {
    icon: 'radio',
    title: 'Always up to date',
    body: 'An endless feed of launches, missions and discoveries that loads as you scroll.',
  },
  {
    icon: 'heart',
    title: 'Save what matters',
    body: 'Keep stories in your favourites. They are still there after a restart.',
  },
  {
    icon: 'share-2',
    title: 'Read and share',
    body: 'Open the full article from the publisher or send it to a friend.',
  },
  {
    icon: 'moon',
    title: 'Easy on the eyes',
    body: 'Calm light and dark themes that remember your choice.',
  },
];


const WIDE_LAYOUT_MIN = 900;


export function WelcomeScreen({ navigation }: AuthStackScreenProps<'Welcome'>) {
  const theme = useTheme();
  const { width } = useWindowDimensions();
  const wide = width >= WIDE_LAYOUT_MIN;

  return (
    <Screen edges={['top', 'bottom', 'left', 'right']}>
      <View style={[styles.toggle, { top: theme.spacing.sm, right: theme.spacing.sm }]}>
        <ThemeToggleButton />
      </View>
      <ScrollView
        testID="welcome-screen"
        contentContainerStyle={[styles.content, { padding: theme.spacing.xl }]}
      >
        <View
          style={[
            styles.inner,
            wide ? styles.row : null,
            { gap: wide ? theme.spacing.xxl * 2 : theme.spacing.xxl },
          ]}
        >
          {/* Hero */}
          <View
            style={[
              wide ? styles.flex : null,
              wide ? styles.start : styles.center,
              { gap: theme.spacing.lg },
            ]}
          >
            <OrbitLogo size={wide ? 120 : 96} animated />
            <AppText
              variant="caption"
              color={theme.colors.primary}
              style={styles.eyebrow}
            >
              ORBIT · SPACE NEWS
            </AppText>
            <AppText
              variant="display"
              accessibilityRole="header"
              style={wide ? null : styles.centerText}
            >
              Your daily launchpad for space news
            </AppText>
            <AppText muted style={wide ? null : styles.centerText}>
              Fresh stories from agencies and newsrooms around the world, in one calm,
              focused feed.
            </AppText>

            <View style={[styles.actions, { gap: theme.spacing.md }]}>
              <Button
                title="Get started"
                icon="arrow-right"
                onPress={() => navigation.navigate('Login')}
                testID="welcome-get-started"
              />
              <Button
                title="Create an account"
                icon="user-plus"
                variant="outline"
                onPress={() => navigation.navigate('Register')}
                testID="welcome-register"
              />
            </View>
          </View>

          {/* Features */}
          <View style={[wide ? styles.flex : null, { gap: theme.spacing.md }]}>
            {FEATURES.map(feature => (
              <View
                key={feature.title}
                style={[
                  styles.feature,
                  {
                    backgroundColor: theme.colors.surface,
                    borderColor: theme.colors.border,
                    borderRadius: theme.radius.lg,
                    padding: theme.spacing.lg,
                    gap: theme.spacing.lg,
                  },
                ]}
              >
                <View
                  style={[
                    styles.badge,
                    { backgroundColor: theme.colors.surfaceAlt, borderRadius: theme.radius.md },
                  ]}
                >
                  <Icon name={feature.icon} color={theme.colors.primary} />
                </View>
                <View style={[styles.flex, { gap: theme.spacing.xxs }]}>
                  <AppText variant="label">{feature.title}</AppText>
                  <AppText variant="caption" muted>
                    {feature.body}
                  </AppText>
                </View>
              </View>
            ))}
            <AppText variant="caption" muted style={styles.centerText}>
              News from Spaceflight News API · Accounts by DummyJSON
            </AppText>
          </View>
        </View>
      </ScrollView>
    </Screen>
  );
}

const styles = StyleSheet.create({
  flex: { flex: 1 },
  content: { flexGrow: 1, justifyContent: 'center', alignItems: 'center' },
  inner: { width: '100%', maxWidth: 1040 },
  row: { flexDirection: 'row', alignItems: 'center' },
  center: { alignItems: 'center' },
  start: { alignItems: 'flex-start' },
  centerText: { textAlign: 'center' },
  eyebrow: { letterSpacing: 3, fontWeight: '700' },
  actions: { alignSelf: 'stretch' },
  toggle: { position: 'absolute', zIndex: 1 },
  feature: {
    flexDirection: 'row',
    alignItems: 'center',
    borderWidth: StyleSheet.hairlineWidth,
  },
  badge: { width: 48, height: 48, alignItems: 'center', justifyContent: 'center' },
});
