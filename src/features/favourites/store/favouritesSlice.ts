import {
  createEntityAdapter,
  createSlice,
  PayloadAction,
} from '@reduxjs/toolkit';
import type { ArticleSummary } from '../../news/types';

// A favourite keeps a snapshot of the card fields (incl. the URL), so the
// Favourites tab and Details can render without a network connection.
export type FavouriteArticle = ArticleSummary & {
  // ISO timestamp used to sort newest-saved first
  savedAt: string;
};

export const toFavourite = (
  article: ArticleSummary,
  savedAt: string,
): FavouriteArticle => ({
  id: article.id,
  title: article.title,
  url: article.url,
  image_url: article.image_url,
  news_site: article.news_site,
  summary: article.summary,
  published_at: article.published_at,
  savedAt,
});

const adapter = createEntityAdapter<FavouriteArticle>({
  sortComparer: (a, b) => b.savedAt.localeCompare(a.savedAt),
});

export type FavouritesState = ReturnType<typeof adapter.getInitialState>;

export const initialFavouritesState: FavouritesState = adapter.getInitialState();

const favouritesSlice = createSlice({
  name: 'favourites',
  initialState: initialFavouritesState,
  reducers: {
    favouriteToggled: {
      reducer(state, action: PayloadAction<FavouriteArticle>) {
        if (state.entities[action.payload.id]) {
          adapter.removeOne(state, action.payload.id);
        } else {
          adapter.addOne(state, action.payload);
        }
      },
      // The timestamp is created here, keeping the reducer pure.
      prepare(article: ArticleSummary) {
        return { payload: toFavourite(article, new Date().toISOString()) };
      },
    },
    favouriteRemoved(state, action: PayloadAction<number>) {
      adapter.removeOne(state, action.payload);
    },
    // Loaded from storage after sign-in. Merges rather than replaces, so a
    // favourite tapped in the moment before loading finished isn't lost.
    favouritesHydrated(state, action: PayloadAction<FavouriteArticle[]>) {
      adapter.addMany(state, action.payload);
    },
    // Signed out: forget this user's favourites in memory (storage is kept).
    favouritesCleared(state) {
      adapter.removeAll(state);
    },
  },
});

export const {
  favouriteToggled,
  favouriteRemoved,
  favouritesHydrated,
  favouritesCleared,
} = favouritesSlice.actions;
export const favouritesReducer = favouritesSlice.reducer;

type WithFavourites = { favourites: FavouritesState };

const selectors = adapter.getSelectors<WithFavourites>(s => s.favourites);

export const selectAllFavourites = selectors.selectAll;
export const selectFavouriteCount = selectors.selectTotal;
export const selectFavouriteById = selectors.selectById;
export const selectIsFavourite = (state: WithFavourites, id: number) =>
  state.favourites.entities[id] !== undefined;
