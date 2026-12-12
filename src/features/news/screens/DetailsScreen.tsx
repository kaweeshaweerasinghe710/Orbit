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
  Banner,
  Button,
  Icon,
  LoadingView,
  Screen,
  StateView,
} from '../../../components';
import { FavouriteButton } from '../../favourites/components/FavouriteButton';
import { selectFavouriteById } from '../../favourites/store/favouritesSlice';
import type { DetailsScreenProps } from '../../../navigation/types';
import { getErrorMessage, isNotFoundError } from '../../../services/api/errors';
import { useAppSelector } from '../../../store/hooks';
import { useTheme } from '../../../theme';
import { useGetArticleByIdQuery } from '../api/newsApi';
import { ArticleImage } from '../components/ArticleImage';
import { ShareButton } from '../components/ShareButton';
import type { Article, ArticleSummary } from '../types';
import { cleanText, formatPublishedDate } from '../utils/articles';


export function DetailsScreen({ route, navigation }: DetailsScreenProps) {
  const { id } = route.params;
  const { data, error, isLoading, isError, isFetching, refetch } =
    useGetArticleByIdQuery(id);
  const saved = useAppSelector(state => selectFavouriteById(state, id));

  const notFound = isNotFoundError(error);
  // Offline (or server down) but this article is a favourite: show the saved
  // copy instead of an error. A 404 means it's gone, so no fallback then
  const showingSavedCopy = !data && isError && !notFound && saved !== undefined;
  const article: DisplayArticle | undefined = data ?? (showingSavedCopy ? saved : undefined);

  // Share + favourite live in the header once there is something to show
  useLayoutEffect(() => {
    navigation.setOptions({
      headerRight: article
        ? () => (
            <View style={styles.headerActions}>
              <ShareButton article={article} />
              <FavouriteButton article={article} />
            </View>
          )
        : undefined,
    });
  }, [navigation, article]);

  if (isLoading) {
    return (
      <Screen>
        <LoadingView message="Loading article…" testID="details-loading" />
      </Screen>
    );
  }

  if (!article) {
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
        notice={
          showingSavedCopy
            ? `${getErrorMessage(error)} Showing your saved copy.`
            : undefined
        }
      />
    </Screen>
  );
}

// A full API article, or a saved favourite (which has no authors/featured)
type DisplayArticle = ArticleSummary & Partial<Pick<Article, 'authors' | 'featured'>>;

type ContentProps = {
  article: DisplayArticle;
  refreshing: boolean;
  onRefresh: () => void;
  //Shown above the content
  notice?: string;
};

function ArticleContent({ article, refreshing, onRefresh, notice }: ContentProps) {
  const theme = useTheme();
  const title = cleanText(article.title);
  const summary = cleanText(article.summary);
  const date = formatPublishedDate(article.published_at);
  const authors = (article.authors ?? []).map(a => a.name).filter(Boolean).join(', ');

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
        {notice ? <Banner tone="info" message={notice} testID="details-offline-notice" /> : null}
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
  headerActions: { flexDirection: 'row', alignItems: 'center' },
});
