import React, { memo, useState } from 'react';
import { Platform, Pressable, StyleSheet, View, ViewStyle } from 'react-native';
import { AppText, Icon } from '../../../components';
import { useTheme } from '../../../theme';
import type { ArticleSummary } from '../types';
import { cleanText, formatPublishedDate } from '../utils/articles';
import { FavouriteButton } from '../../favourites/components/FavouriteButton';
import { openOriginalArticle } from '../utils/openArticle';
import { ArticleImage } from './ArticleImage';
import { ShareButton } from './ShareButton';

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
  // Mouse hover (web / desktop); touch devices never fire it.
  const [hovered, setHovered] = useState(false);

  return (
    <Pressable
      onPress={() => onPress(article.id)}
      onHoverIn={() => setHovered(true)}
      onHoverOut={() => setHovered(false)}
      accessibilityRole="button"
      accessibilityLabel={`${title}. ${article.news_site}, ${date}`}
      accessibilityHint="Opens the article details"
      testID={`article-card-${article.id}`}
      style={({ pressed }) => [
        styles.card,
        webTransition,
        {
          backgroundColor: theme.colors.surface,
          borderColor: hovered ? theme.colors.primary : theme.colors.border,
          borderRadius: theme.radius.lg,
          shadowColor: hovered ? theme.colors.primary : theme.colors.shadow,
          shadowOpacity: hovered ? 0.3 : theme.dark ? 0.35 : 0.08,
          shadowRadius: hovered ? 24 : 8,
          shadowOffset: { width: 0, height: hovered ? 12 : 2 },
          elevation: pressed ? 1 : 3,
          transform: [
            { translateY: hovered && !pressed ? -4 : 0 },
            { scale: pressed ? 0.98 : 1 },
          ],
        },
      ]}
    >
      <View style={styles.imageFrame}>
        <ArticleImage
          uri={article.image_url}
          style={[
            styles.image,
            webTransition,
            { transform: [{ scale: hovered ? 1.06 : 1 }] },
          ]}
        />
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
        <AppText
          variant="heading"
          numberOfLines={2}
          color={hovered ? theme.colors.primary : undefined}
        >
          {title}
        </AppText>
        {summary ? (
          <AppText muted numberOfLines={3}>
            {summary}
          </AppText>
        ) : null}
      </View>

      <View
        style={[
          styles.footer,
          {
            borderTopColor: theme.colors.border,
            paddingLeft: theme.spacing.lg,
            paddingRight: theme.spacing.xs,
          },
        ]}
      >
        <Pressable
          onPress={() => openOriginalArticle(article.url)}
          role="link"
          aria-label={`Read full article on ${article.news_site}`}
          testID={`read-full-article-${article.id}`}
          style={({ pressed }) => [
            styles.readMore,
            {
              minHeight: theme.minTouchTarget,
              gap: theme.spacing.xs,
              opacity: pressed ? 0.6 : 1,
            },
          ]}
        >
          <AppText variant="label" color={theme.colors.primary}>
            Read full article
          </AppText>
          <View
            style={[
              webTransition,
              { transform: [{ translateX: hovered ? theme.spacing.xs : 0 }] },
            ]}
          >
            <Icon name="arrow-right" size={theme.iconSize.sm} color={theme.colors.primary} />
          </View>
        </Pressable>
        <ShareButton article={article} />
      </View>
    </Pressable>
  );
});


const webTransition = Platform.select<ViewStyle>({
  web: {
    transitionProperty: 'transform, box-shadow, border-color',
    transitionDuration: '220ms',
    transitionTimingFunction: 'ease-out',
  } as ViewStyle,
  default: {},
});

const styles = StyleSheet.create({
  card: { flex: 1, overflow: 'hidden', borderWidth: StyleSheet.hairlineWidth },
  imageFrame: { overflow: 'hidden' },
  image: { width: '100%', aspectRatio: 16 / 9 },
  meta: { flexDirection: 'row', alignItems: 'center', flexWrap: 'wrap' },
  favourite: { position: 'absolute' },
  chip: { flexDirection: 'row', alignItems: 'center', maxWidth: '70%' },
  footer: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    borderTopWidth: StyleSheet.hairlineWidth,
  },
  readMore: { flexDirection: 'row', alignItems: 'center' },
});
