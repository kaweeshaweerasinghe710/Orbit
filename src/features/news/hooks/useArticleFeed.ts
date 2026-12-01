import { useCallback, useMemo, useState } from 'react';
import { useGetArticlesInfiniteQuery } from '../api/newsApi';
import { flattenUniqueArticles } from '../utils/articles';

export function useArticleFeed() {
  const {
    data,
    error,
    isLoading,
    isError,
    isFetching,
    isFetchingNextPage,
    isFetchNextPageError,
    hasNextPage,
    fetchNextPage,
    refetch,
  } = useGetArticlesInfiniteQuery();

  const [isRefreshing, setIsRefreshing] = useState(false);

  // No duplicates even if the feed shifted between page requests.
  const articles = useMemo(() => flattenUniqueArticles(data?.pages), [data]);

 
  const loadMore = useCallback(() => {
    if (hasNextPage && !isFetching && !isFetchNextPageError) {
      fetchNextPage();
    }
  }, [hasNextPage, isFetching, isFetchNextPageError, fetchNextPage]);

  const retryLoadMore = useCallback(() => {
    fetchNextPage();
  }, [fetchNextPage]);

  // Pull-to-refresh: reload only page 1 and drop the older cached pages
  const refresh = useCallback(async () => {
    setIsRefreshing(true);
    try {
      await refetch({ refetchCachedPages: false });
    } finally {
      setIsRefreshing(false);
    }
  }, [refetch]);

  return {
    articles,
    error,
    // First load with nothing cached yet
    isInitialLoading: isLoading,
    // First load failed and there is nothing to show
    isInitialError: isError && articles.length === 0,
    isRefreshing,
    isLoadingMore: isFetchingNextPage,
    loadMoreFailed: isFetchNextPageError,
    hasMore: hasNextPage,
    loadMore,
    retryLoadMore,
    refresh,
    retry: refetch,
  };
}
