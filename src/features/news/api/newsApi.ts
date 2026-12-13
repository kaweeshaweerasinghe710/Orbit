import { API_CONFIG } from '../../../config/api';
import { spaceflightApi } from '../../../services/api/spaceflightApi';
import type { Article, ArticlesPage } from '../types';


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

    getLatestArticles: builder.query<ArticlesPage, number>({
      query: limit => ({
        url: 'articles/',
        params: { limit, ordering: '-published_at' },
      }),
    }),

    // Details screen: fetched by ID so it never depends on list data
    getArticleById: builder.query<Article, number>({
      query: id => `articles/${id}/`,
      providesTags: (_result, _error, id) => [{ type: 'Article', id }],
    }),
  }),
});

export const {
  useGetArticlesInfiniteQuery,
  useGetArticleByIdQuery,
  useGetLatestArticlesQuery,
} = newsApi;
