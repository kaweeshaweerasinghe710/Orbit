import React, { useCallback } from 'react';
import { Alert, Platform, Pressable, Share, StyleSheet } from 'react-native';
import { Icon } from '../../../components';
import { useTheme } from '../../../theme';
import type { ArticleSummary } from '../types';
import { buildArticleShareContent } from '../utils/share';

type Props = {
  article: Pick<ArticleSummary, 'id' | 'title' | 'url' | 'news_site'>;
};


export function ShareButton({ article }: Props) {
  const theme = useTheme();

  const share = useCallback(async () => {
    try {
      await Share.share(buildArticleShareContent(article, Platform.OS), {
        dialogTitle: 'Share article',
        subject: article.title,
      });
    } catch {
      // Dismissing the sheet is not an error; this only fires when sharing
      // is unavailable (e.g. a browser without the Web Share API).
      Alert.alert("Can't share", 'Sharing is not available on this device.');
    }
  }, [article]);

  return (
    <Pressable
      testID={`share-button-${article.id}`}
      onPress={share}
      role="button"
      aria-label="Share article"
      hitSlop={theme.spacing.xs}
      style={({ pressed }) => [
        styles.button,
        {
          width: theme.minTouchTarget,
          height: theme.minTouchTarget,
          borderRadius: theme.radius.pill,
          opacity: pressed ? 0.6 : 1,
        },
      ]}
    >
      <Icon name="share-2" color={theme.colors.text} />
    </Pressable>
  );
}

const styles = StyleSheet.create({
  button: { alignItems: 'center', justifyContent: 'center' },
});
