import React, { useCallback } from 'react';
import {
  FlatList,
  ListRenderItem,
  RefreshControl,
  StyleSheet,
  useWindowDimensions,
} from 'react-native';
import { LoadingView, Screen, StateView } from '../../../components';
import type { HomeStackScreenProps } from '../../../navigation/types';
import { getErrorMessage } from '../../../services/api/errors';
import { useTheme } from '../../../theme';
import { ArticleCard } from '../components/ArticleCard';
import { ListFooter } from '../components/ListFooter';
import { useArticleFeed } from '../hooks/useArticleFeed';
import type { Article } from '../types';

/** Two columns on tablets / landscape, one on phones. */
const TWO_COLUMN_MIN_WIDTH = 720;

const keyExtractor = (item: Article) => String(item.id);

export function HomeScreen({ navigation }: HomeStackScreenProps<'Home'>) {
  const theme = useTheme();
  const { width } = useWindowDimensions();
  const numColumns = width >= TWO_COLUMN_MIN_WIDTH ? 2 : 1;
  const feed = useArticleFeed();

  const openArticle = useCallback(
    (id: number) => navigation.navigate('Details', { id }),
    [navigation],
  );

  const renderItem: ListRenderItem<Article> = useCallback(
    ({ item }) => <ArticleCard article={item} onPress={openArticle} />,
    [openArticle],
  );

  if (feed.isInitialLoading) {
    return (
      <Screen>
        <LoadingView message="Loading space news…" testID="home-loading" />
      </Screen>
    );
  }

  if (feed.isInitialError) {
    return (
      <Screen>
        <StateView
          testID="home-error"
          icon="wifi-off"
          title="Couldn't load articles"
          message={getErrorMessage(feed.error)}
          actionLabel="Try again"
          onAction={feed.retry}
        />
      </Screen>
    );
  }

  return (
    <Screen>
      <FlatList
        testID="article-list"
        // Changing numColumns on the fly isn't supported, so remount instead.
        key={`columns-${numColumns}`}
        data={feed.articles}
        keyExtractor={keyExtractor}
        renderItem={renderItem}
        numColumns={numColumns}
        columnWrapperStyle={numColumns > 1 ? { gap: theme.spacing.lg } : undefined}
        contentContainerStyle={[
          styles.content,
          { padding: theme.spacing.lg, gap: theme.spacing.lg },
          feed.articles.length === 0 && styles.emptyContent,
        ]}
        onEndReached={feed.loadMore}
        onEndReachedThreshold={0.5}
        refreshControl={
          <RefreshControl
            refreshing={feed.isRefreshing}
            onRefresh={feed.refresh}
            colors={[theme.colors.primary]}
            tintColor={theme.colors.primary}
            progressBackgroundColor={theme.colors.surface}
          />
        }
        ListEmptyComponent={
          <StateView
            testID="home-empty"
            icon="inbox"
            title="No articles yet"
            message="Pull down to check for new space news."
          />
        }
        ListFooterComponent={
          feed.articles.length > 0 ? (
            <ListFooter
              isLoadingMore={feed.isLoadingMore}
              loadMoreFailed={feed.loadMoreFailed}
              hasMore={feed.hasMore}
              onRetry={feed.retryLoadMore}
            />
          ) : undefined
        }
        initialNumToRender={6}
        maxToRenderPerBatch={6}
        windowSize={11}
        removeClippedSubviews
      />
    </Screen>
  );
}

const styles = StyleSheet.create({
  content: { width: '100%', maxWidth: 1100, alignSelf: 'center' },
  emptyContent: { flexGrow: 1 },
});
