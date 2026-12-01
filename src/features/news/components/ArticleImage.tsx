import React, { useState } from 'react';
import { Image, StyleProp, StyleSheet, View, ViewStyle } from 'react-native';
import { Icon } from '../../../components';
import { useTheme } from '../../../theme';

type Props = {
  uri: string | null;
  style?: StyleProp<ViewStyle>;
};

// Article image with a placeholder for missing or broken URLs
export function ArticleImage({ uri, style }: Props) {
  const theme = useTheme();
  const [failed, setFailed] = useState(false);

  return (
    <View style={[styles.frame, { backgroundColor: theme.colors.surfaceAlt }, style]}>
      {uri && !failed ? (
        <Image
          source={{ uri }}
          style={StyleSheet.absoluteFill}
          resizeMode="cover"
          onError={() => setFailed(true)}
          accessibilityIgnoresInvertColors
        />
      ) : (
        <Icon name="image" size={32} color={theme.colors.textMuted} />
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  frame: { overflow: 'hidden', alignItems: 'center', justifyContent: 'center' },
});
