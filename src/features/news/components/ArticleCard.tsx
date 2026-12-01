import React, { memo } from 'react';
import { Pressable, StyleSheet, View } from 'react-native';
import { AppText, Icon } from '../../../components';
import { useTheme } from '../../../theme';
import type { ArticleSummary } from '../types';
import { cleanText, formatPublishedDate } from '../utils/articles';
import { FavouriteButton } from '../../favourites/components/FavouriteButton';
import { ArticleImage } from './ArticleImage';

type Props = {
  article: ArticleSummary;
  onPress: (id: number) => void;
};

// One article in the list. Memoised so FlatList only re-renders cards whose
// data changed when new pages are appended.
export const ArticleCard = memo(function ArticleCardView({ article, onPress }: Props) {
  const theme = useTheme();
  const title = cleanText(article.title);
  const summary = cleanText(article.summary);
  const date = formatPublishedDate(article.published_at);

  return (
    <Pressable
      onPress={() => onPress(article.id)}
      accessibilityRole="button"
      accessibilityLabel={`${title}. ${article.news_site}, ${date}`}
      accessibilityHint="Opens the article details"
      testID={`article-card-${article.id}`}
      style={({ pressed }) => [
        styles.card,
        {
          backgroundColor: theme.colors.surface,
          borderColor: theme.colors.border,
          borderRadius: theme.radius.lg,
          opacity: pressed ? 0.9 : 1,
        },
      ]}
    >
      <View>
        <ArticleImage uri={article.image_url} style={styles.image} />
        <FavouriteButton
          article={article}
          variant="overlay"
          style={[styles.favourite, { top: theme.spacing.sm, right: theme.spacing.sm }]}
        />
      </View>
      <View style={{ padding: theme.spacing.lg, gap: theme.spacing.sm }}>
        <View style={[styles.meta, { gap: theme.spacing.sm }]}>
          <View
            style={[
              styles.chip,
              {
                backgroundColor: theme.colors.surfaceAlt,
                borderRadius: theme.radius.pill,
                paddingHorizontal: theme.spacing.sm,
                paddingVertical: theme.spacing.xxs,
                gap: theme.spacing.xs,
              },
            ]}
          >
            <Icon name="radio" size={theme.iconSize.sm} color={theme.colors.primary} />
            <AppText variant="caption" color={theme.colors.primary} numberOfLines={1}>
              {article.news_site}
            </AppText>
          </View>
          {date ? (
            <AppText variant="caption" muted>
              {date}
            </AppText>
          ) : null}
        </View>
        <AppText variant="heading" numberOfLines={2}>
          {title}
        </AppText>
        {summary ? (
          <AppText muted numberOfLines={3}>
            {summary}
          </AppText>
        ) : null}
      </View>
    </Pressable>
  );
});

const styles = StyleSheet.create({
  card: { flex: 1, overflow: 'hidden', borderWidth: StyleSheet.hairlineWidth },
  image: { width: '100%', aspectRatio: 16 / 9 },
  meta: { flexDirection: 'row', alignItems: 'center', flexWrap: 'wrap' },
  favourite: { position: 'absolute' },
  chip: { flexDirection: 'row', alignItems: 'center', maxWidth: '70%' },
});
