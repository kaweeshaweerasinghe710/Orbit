import React, { useCallback, useLayoutEffect } from 'react';
import {
  Alert,
  Linking,
  RefreshControl,
  ScrollView,
  StyleSheet,
  View,
} from 'react-native';
import {
  AppText,
  Button,
  Icon,
  LoadingView,
  Screen,
  StateView,
} from '../../../components';
import { FavouriteButton } from '../../favourites/components/FavouriteButton';
import type { DetailsScreenProps } from '../../../navigation/types';
import { getErrorMessage, isNotFoundError } from '../../../services/api/errors';
import { useTheme } from '../../../theme';
import { useGetArticleByIdQuery } from '../api/newsApi';
import { ArticleImage } from '../components/ArticleImage';
import type { Article } from '../types';
import { cleanText, formatPublishedDate } from '../utils/articles';

/** Details receives only the ID and loads its own data. */
export function DetailsScreen({ route, navigation }: DetailsScreenProps) {
  const { id } = route.params;
  const { data: article, error, isLoading, isError, isFetching, refetch } =
    useGetArticleByIdQuery(id);

  // The favourite toggle lives in the header once the article has loaded.
  useLayoutEffect(() => {
    navigation.setOptions({
      headerRight: article ? () => <FavouriteButton article={article} /> : undefined,
    });
  }, [navigation, article]);

  if (isLoading) {
    return (
      <Screen>
        <LoadingView message="Loading article…" testID="details-loading" />
      </Screen>
    );
  }

  if (isError || !article) {
    const notFound = isNotFoundError(error);
    return (
      <Screen>
        <StateView
          testID="details-error"
          icon={notFound ? 'file-minus' : 'wifi-off'}
          title={notFound ? 'Article not found' : "Couldn't load this article"}
          message={
            notFound
              ? 'It may have been removed by the publisher.'
              : getErrorMessage(error)
          }
          actionLabel={notFound ? 'Go back' : 'Try again'}
          onAction={notFound ? navigation.goBack : refetch}
        />
      </Screen>
    );
  }

  return (
    <Screen>
      <ArticleContent
        article={article}
        refreshing={isFetching}
        onRefresh={refetch}
      />
    </Screen>
  );
}

type ContentProps = {
  article: Article;
  refreshing: boolean;
  onRefresh: () => void;
};

function ArticleContent({ article, refreshing, onRefresh }: ContentProps) {
  const theme = useTheme();
  const title = cleanText(article.title);
  const summary = cleanText(article.summary);
  const date = formatPublishedDate(article.published_at);
  const authors = article.authors.map(a => a.name).filter(Boolean).join(', ');

  const openOriginal = useCallback(async () => {
    try {
      await Linking.openURL(article.url);
    } catch {
      Alert.alert("Can't open link", 'No app is available to open this article.');
    }
  }, [article.url]);

  return (
    <ScrollView
      testID="details-scroll"
      contentContainerStyle={[styles.content, { paddingBottom: theme.spacing.xxl }]}
      refreshControl={
        <RefreshControl
          refreshing={refreshing}
          onRefresh={onRefresh}
          colors={[theme.colors.primary]}
          tintColor={theme.colors.primary}
          progressBackgroundColor={theme.colors.surface}
        />
      }
    >
      <ArticleImage uri={article.image_url} style={styles.hero} />

      <View style={{ padding: theme.spacing.xl, gap: theme.spacing.lg }}>
        <View style={[styles.row, { gap: theme.spacing.md }]}>
          <MetaItem icon="radio" text={article.news_site} />
          {date ? <MetaItem icon="calendar" text={date} /> : null}
          {article.featured ? <MetaItem icon="star" text="Featured" /> : null}
        </View>

        <AppText variant="title" accessibilityRole="header" testID="details-title">
          {title}
        </AppText>

        {authors ? (
          <AppText variant="label" muted>
            By {authors}
          </AppText>
        ) : null}

        <View style={[styles.divider, { backgroundColor: theme.colors.border }]} />

        <AppText testID="details-summary">
          {summary || 'No summary is available for this article.'}
        </AppText>

        <Button
          title="Read full article"
          icon="external-link"
          onPress={openOriginal}
          testID="details-open-original"
        />
        <AppText variant="caption" muted style={styles.center}>
          Opens on {article.news_site} in your browser
        </AppText>
      </View>
    </ScrollView>
  );
}

function MetaItem({ icon, text }: { icon: 'radio' | 'calendar' | 'star'; text: string }) {
  const theme = useTheme();
  return (
    <View style={[styles.row, { gap: theme.spacing.xs }]}>
      <Icon name={icon} size={theme.iconSize.sm} color={theme.colors.primary} />
      <AppText variant="caption" muted>
        {text}
      </AppText>
    </View>
  );
}

const styles = StyleSheet.create({
  content: { width: '100%', maxWidth: 760, alignSelf: 'center' },
  hero: { width: '100%', aspectRatio: 16 / 9 },
  row: { flexDirection: 'row', alignItems: 'center', flexWrap: 'wrap' },
  divider: { height: StyleSheet.hairlineWidth },
  center: { textAlign: 'center' },
});
