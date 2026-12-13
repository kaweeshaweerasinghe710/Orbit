import React, { useState } from 'react';
import { Platform, Pressable, StyleProp, StyleSheet, View, ViewStyle } from 'react-native';
import { AppText, Icon, IconName } from '../../../components';
import { useTheme } from '../../../theme';

type Props = {
  icon: IconName;
  title: string;
  body: string;
  style?: StyleProp<ViewStyle>;
};

const webTransition = Platform.select<ViewStyle>({
  web: {
    transitionProperty: 'transform, border-color',
    transitionDuration: '200ms',
    transitionTimingFunction: 'ease-out',
  } as ViewStyle,
  default: {},
});

/** One selling point on the landing page; lifts slightly on mouse hover. */
export function FeatureCard({ icon, title, body, style }: Props) {
  const theme = useTheme();
  const [hovered, setHovered] = useState(false);

  return (
    // A Pressable only for hover tracking; the card itself is not a button.
    <Pressable
      onHoverIn={() => setHovered(true)}
      onHoverOut={() => setHovered(false)}
      accessible={false}
      style={[
        styles.card,
        webTransition,
        {
          backgroundColor: theme.colors.surface,
          borderColor: hovered ? theme.colors.primary : theme.colors.border,
          borderRadius: theme.radius.lg,
          padding: theme.spacing.lg,
          gap: theme.spacing.md,
          transform: [{ translateY: hovered ? -3 : 0 }],
        },
        style,
      ]}
    >
      <View
        style={[
          styles.badge,
          { backgroundColor: theme.colors.surfaceAlt, borderRadius: theme.radius.md },
        ]}
      >
        <Icon name={icon} color={theme.colors.primary} />
      </View>
      <View style={{ gap: theme.spacing.xxs }}>
        <AppText variant="label">{title}</AppText>
        <AppText variant="caption" muted>
          {body}
        </AppText>
      </View>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  card: { borderWidth: StyleSheet.hairlineWidth },
  badge: { width: 48, height: 48, alignItems: 'center', justifyContent: 'center' },
});
