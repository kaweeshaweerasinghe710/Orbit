import { API_CONFIG } from '../../../config/api';
import { spaceflightApi } from '../../../services/api/spaceflightApi';
import type { ArticlesPage } from '../types';


export const getNextOffset = (
  lastPage: ArticlesPage,
  lastOffset: number,
  pageSize: number = API_CONFIG.pageSize,
): number | undefined => (lastPage.next ? lastOffset + pageSize : undefined);

export const newsApi = spaceflightApi.injectEndpoints({
  endpoints: builder => ({
    getArticles: builder.infiniteQuery<ArticlesPage, void, number>({
      infiniteQueryOptions: {
        initialPageParam: 0,
        getNextPageParam: (lastPage, _allPages, lastOffset) =>
          getNextOffset(lastPage, lastOffset),
      },
      query: ({ pageParam }) => ({
        url: 'articles/',
        params: {
          limit: API_CONFIG.pageSize,
          offset: pageParam,
          ordering: '-published_at',
        },
      }),
      providesTags: [{ type: 'Article', id: 'LIST' }],
    }),
  }),
});

export const { useGetArticlesInfiniteQuery } = newsApi;
