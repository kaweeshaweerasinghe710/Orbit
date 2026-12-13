import React from 'react';
import { Pressable, ScrollView, StyleSheet, useWindowDimensions, View } from 'react-native';
import {
  AppText,
  Button,
  Icon,
  IconName,
  OrbitLogo,
  Screen,
  Starfield,
  ThemeToggleButton,
} from '../../../components';
import type { AuthStackScreenProps } from '../../../navigation/types';
import { useTheme } from '../../../theme';
import { FeatureCard } from '../components/FeatureCard';
import { LatestPreview } from '../components/LatestPreview';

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

const HIGHLIGHTS = ['Free', 'No ads', 'Light & dark themes'];

const WIDE_LAYOUT_MIN = 900;


export function WelcomeScreen({ navigation }: AuthStackScreenProps<'Welcome'>) {
  const theme = useTheme();
  const { width } = useWindowDimensions();
  const wide = width >= WIDE_LAYOUT_MIN;
  const goToLogin = () => navigation.navigate('Login');
  const goToRegister = () => navigation.navigate('Register');

  return (
    <Screen edges={['top', 'bottom', 'left', 'right']}>
      <ScrollView testID="welcome-screen" contentContainerStyle={styles.scroll}>
      
        <View style={[styles.hero, { paddingBottom: theme.spacing.xxl * 2 }]}>
          <Starfield />
          {/* Soft planet glow behind the hero */}
          <View
            pointerEvents="none"
            style={[
              styles.glow,
              wide ? styles.glowWide : styles.glowNarrow,
              { backgroundColor: theme.colors.primary },
            ]}
          />

          <View style={[styles.container, { paddingHorizontal: theme.spacing.xl }]}>
            {/* Top bar */}
            <View style={[styles.topBar, { paddingVertical: theme.spacing.md }]}>
              <View style={[styles.row, { gap: theme.spacing.sm }]}>
                <OrbitLogo size={36} />
                <AppText variant="heading">Orbit</AppText>
              </View>
              <View style={styles.row}>
                <ThemeToggleButton />
                <Pressable
                  onPress={goToLogin}
                  role="link"
                  testID="welcome-sign-in"
                  style={({ pressed }) => [
                    styles.center,
                    {
                      minHeight: theme.minTouchTarget,
                      paddingHorizontal: theme.spacing.md,
                      opacity: pressed ? 0.6 : 1,
                    },
                  ]}
                >
                  <AppText variant="label" color={theme.colors.primary}>
                    Sign in
                  </AppText>
                </Pressable>
              </View>
            </View>

            <View
              style={[
                wide ? styles.row : null,
                {
                  gap: wide ? theme.spacing.xxl * 2 : theme.spacing.xxl,
                  paddingTop: wide ? theme.spacing.xxl * 2 : theme.spacing.xl,
                },
              ]}
            >
              {/* Pitch */}
              <View
                style={[
                  wide ? styles.flex : null,
                  wide ? styles.start : styles.centerItems,
                  { gap: theme.spacing.lg },
                ]}
              >
                <View style={[styles.orbitFrame, wide ? styles.orbitFrameWide : styles.orbitFrameNarrow]}>
                  <View style={[styles.ring, styles.ringOuter, { borderColor: theme.colors.border }]} />
                  <View style={[styles.ring, styles.ringInner, { borderColor: theme.colors.border }]} />
                  <OrbitLogo size={wide ? 96 : 80} animated />
                </View>

                <View
                  style={[
                    styles.pill,
                    {
                      backgroundColor: theme.colors.surfaceAlt,
                      borderRadius: theme.radius.pill,
                      paddingHorizontal: theme.spacing.md,
                      paddingVertical: theme.spacing.xs,
                      gap: theme.spacing.xs,
                    },
                  ]}
                >
          
                </View>

                <AppText
                  variant="display"
                  accessibilityRole="header"
                  style={[styles.headline, wide ? null : styles.centerText]}
                >
                  Your daily launchpad for{' '}
                  <AppText variant="display" color={theme.colors.primary}>
                    space news
                  </AppText>
                </AppText>
                <AppText muted style={[styles.lede, wide ? null : styles.centerText]}>
                  Launches, missions and discoveries from agencies and newsrooms around
                  the world, in one calm, focused feed.
                </AppText>

                <View
                  style={[
                    wide ? styles.row : styles.stretch,
                    { gap: theme.spacing.md },
                  ]}
                >
                  <Button
                    title="Get started"
                    icon="arrow-right"
                    onPress={goToLogin}
                    testID="welcome-get-started"
                    style={wide ? styles.ctaWide : null}
                  />
                  <Button
                    title="Create an account"
                    icon="user-plus"
                    variant="outline"
                    onPress={goToRegister}
                    testID="welcome-register"
                    style={wide ? styles.ctaWide : null}
                  />
                </View>

                <View style={[styles.row, styles.wrap, { gap: theme.spacing.lg }]}>
                  {HIGHLIGHTS.map(item => (
                    <View key={item} style={[styles.row, { gap: theme.spacing.xs }]}>
                      <Icon name="check-circle" size={theme.iconSize.sm} color={theme.colors.success} />
                      <AppText variant="caption" muted>
                        {item}
                      </AppText>
                    </View>
                  ))}
                </View>
              </View>

              {/* Live preview */}
              <View style={wide ? styles.flex : null}>
                <LatestPreview onSeeAll={goToLogin} />
              </View>
            </View>
          </View>
        </View>

      
        <View
          style={[
            styles.container,
            { paddingHorizontal: theme.spacing.xl, gap: theme.spacing.lg },
          ]}
        >
          <View style={[styles.centerItems, { gap: theme.spacing.xs }]}>
            <AppText variant="caption" color={theme.colors.primary} style={styles.eyebrow}>
              WHY ORBIT
            </AppText>
            <AppText variant="title" accessibilityRole="header" style={styles.centerText}>
              Everything you need to follow space
            </AppText>
          </View>
          <View style={[styles.row, styles.wrap, { gap: theme.spacing.md }]}>
            {FEATURES.map(feature => (
              <FeatureCard
                key={feature.title}
                {...feature}
                style={wide ? styles.featureHalf : styles.featureFull}
              />
            ))}
          </View>

   
          <View
            style={[
              styles.band,
              wide ? styles.row : styles.centerItems,
              {
                backgroundColor: theme.colors.surfaceAlt,
                borderRadius: theme.radius.lg,
                padding: theme.spacing.xl,
                gap: theme.spacing.lg,
                marginTop: theme.spacing.xl,
              },
            ]}
          >
            <View style={[wide ? styles.flex : styles.centerItems, { gap: theme.spacing.xs }]}>
              <AppText variant="heading" style={wide ? null : styles.centerText}>
                Ready for lift-off?
              </AppText>
              <AppText muted style={wide ? null : styles.centerText}>
                Sign in with the demo account and start reading in seconds.
              </AppText>
            </View>
            <Button
              title="Get started"
              icon="arrow-right"
              onPress={goToLogin}
              testID="welcome-get-started-bottom"
              style={wide ? styles.ctaWide : styles.stretch}
            />
          </View>

       
          <View
            style={[
              styles.footer,
              {
                borderTopColor: theme.colors.border,
                paddingVertical: theme.spacing.xl,
                gap: theme.spacing.xs,
                marginTop: theme.spacing.lg,
              },
            ]}
          >
            <View style={[styles.row, { gap: theme.spacing.sm }]}>
              <OrbitLogo size={20} />
              <AppText variant="label">Orbit</AppText>
            </View>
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
  scroll: { flexGrow: 1 },
  flex: { flex: 1 },
  row: { flexDirection: 'row', alignItems: 'center' },
  wrap: { flexWrap: 'wrap', justifyContent: 'center' },
  center: { alignItems: 'center', justifyContent: 'center' },
  centerItems: { alignItems: 'center' },
  start: { alignItems: 'flex-start' },
  stretch: { alignSelf: 'stretch' },
  centerText: { textAlign: 'center' },
  container: { width: '100%', maxWidth: 1120, alignSelf: 'center' },
  hero: { overflow: 'hidden' },
  topBar: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' },
  glow: { position: 'absolute', opacity: 0.1, borderRadius: 9999 },
  glowWide: { width: 720, height: 720, top: -240, left: -200 },
  glowNarrow: { width: 480, height: 480, top: -140, alignSelf: 'center' },
  orbitFrame: { aspectRatio: 1, alignItems: 'center', justifyContent: 'center' },
  orbitFrameWide: { width: 140 },
  orbitFrameNarrow: { width: 112 },
  ring: { position: 'absolute', borderWidth: 1, borderRadius: 9999 },
  ringOuter: { width: '100%', height: '100%' },
  ringInner: { width: '78%', height: '78%' },
  pill: { flexDirection: 'row', alignItems: 'center' },
  headline: { maxWidth: 560 },
  lede: { maxWidth: 520 },
  ctaWide: { minWidth: 200 },
  eyebrow: { letterSpacing: 3, fontWeight: '700' },
  featureHalf: { width: '48%', flexGrow: 1 },
  featureFull: { width: '100%' },
  band: { justifyContent: 'space-between' },
  footer: { alignItems: 'center', borderTopWidth: StyleSheet.hairlineWidth },
});
