import React from 'react';
import { Pressable, StyleSheet, View } from 'react-native';
import { AppText, Icon } from '../../../components';
import { useTheme } from '../../../theme';
import { useGetLatestArticlesQuery } from '../../news/api/newsApi';
import { ArticleImage } from '../../news/components/ArticleImage';
import { cleanText, formatPublishedDate } from '../../news/utils/articles';

export const PREVIEW_COUNT = 3;

type Props = {
  onSeeAll: () => void;
};


export function LatestPreview({ onSeeAll }: Props) {
  const theme = useTheme();
  const { data, isLoading, isError } = useGetLatestArticlesQuery(PREVIEW_COUNT);

  if (isError) {
    return null;
  }

  const rows = data?.results.slice(0, PREVIEW_COUNT);

  return (
    <View
      testID="landing-preview"
      style={[
        styles.card,
        {
          backgroundColor: theme.colors.surface,
          borderColor: theme.colors.border,
          borderRadius: theme.radius.lg,
          padding: theme.spacing.lg,
          gap: theme.spacing.md,
          shadowColor: theme.colors.shadow,
        },
      ]}
    >
      <View style={[styles.row, { gap: theme.spacing.sm }]}>
        <View
          style={[styles.liveDot, { backgroundColor: theme.colors.success }]}
        />
        <AppText variant="label">Latest from orbit</AppText>
        <AppText variant="caption" muted style={styles.pushRight}>
          Live
        </AppText>
      </View>

      {isLoading || !rows
        ? Array.from({ length: PREVIEW_COUNT }, (_, i) => <SkeletonRow key={i} />)
        : rows.map((article, index) => (
            <View
              key={article.id}
              testID={`landing-preview-item-${index}`}
              style={[
                styles.row,
                { gap: theme.spacing.md },
                index > 0 && [
                  styles.divided,
                  { paddingTop: theme.spacing.md, borderTopColor: theme.colors.border },
                ],
              ]}
            >
              <ArticleImage
                uri={article.image_url}
                style={[styles.thumb, { borderRadius: theme.radius.md }]}
              />
              <View style={[styles.flex, { gap: theme.spacing.xxs }]}>
                <AppText variant="caption" color={theme.colors.primary} numberOfLines={1}>
                  {article.news_site} · {formatPublishedDate(article.published_at)}
                </AppText>
                <AppText variant="label" numberOfLines={2}>
                  {cleanText(article.title)}
                </AppText>
              </View>
            </View>
          ))}

      <Pressable
        onPress={onSeeAll}
        role="link"
        testID="landing-preview-see-all"
        style={({ pressed }) => [
          styles.row,
          styles.center,
          { minHeight: theme.minTouchTarget, gap: theme.spacing.xs, opacity: pressed ? 0.6 : 1 },
        ]}
      >
        <AppText variant="label" color={theme.colors.primary}>
          Sign in to read the full feed
        </AppText>
        <Icon name="arrow-right" size={theme.iconSize.sm} color={theme.colors.primary} />
      </Pressable>
    </View>
  );
}

function SkeletonRow() {
  const theme = useTheme();
  const block = { backgroundColor: theme.colors.surfaceAlt, borderRadius: theme.radius.sm };
  return (
    <View style={[styles.row, { gap: theme.spacing.md }]} testID="landing-preview-skeleton">
      <View style={[styles.thumb, block, { borderRadius: theme.radius.md }]} />
      <View style={[styles.flex, { gap: theme.spacing.sm }]}>
        <View style={[block, styles.lineShort]} />
        <View style={[block, styles.line]} />
        <View style={[block, styles.lineMid]} />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  flex: { flex: 1 },
  row: { flexDirection: 'row', alignItems: 'center' },
  center: { justifyContent: 'center' },
  pushRight: { marginLeft: 'auto' },
  divided: { borderTopWidth: StyleSheet.hairlineWidth },
  liveDot: { width: 8, height: 8, borderRadius: 4 },
  thumb: { width: 64, height: 64 },
  line: { height: 12, width: '100%' },
  lineMid: { height: 12, width: '70%' },
  lineShort: { height: 10, width: '40%' },
  card: {
    borderWidth: StyleSheet.hairlineWidth,
    shadowOpacity: 0.12,
    shadowRadius: 24,
    shadowOffset: { width: 0, height: 12 },
    elevation: 4,
  },
});
