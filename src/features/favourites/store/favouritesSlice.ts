import {
  createEntityAdapter,
  createSlice,
  PayloadAction,
} from '@reduxjs/toolkit';
import type { Article } from '../../news/types';


export type FavouriteArticle = Pick<
  Article,
  'id' | 'title' | 'image_url' | 'news_site' | 'summary' | 'published_at'
> & {
  // ISO timestamp used to sort newest-saved first
  savedAt: string;
};

export const toFavourite = (
  article: Article,
  savedAt: string,
): FavouriteArticle => ({
  id: article.id,
  title: article.title,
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
      prepare(article: Article) {
        return { payload: toFavourite(article, new Date().toISOString()) };
      },
    },
    favouriteRemoved(state, action: PayloadAction<number>) {
      adapter.removeOne(state, action.payload);
    },
  },
});

export const { favouriteToggled, favouriteRemoved } = favouritesSlice.actions;
export const favouritesReducer = favouritesSlice.reducer;

type WithFavourites = { favourites: FavouritesState };

const selectors = adapter.getSelectors<WithFavourites>(s => s.favourites);

export const selectAllFavourites = selectors.selectAll;
export const selectFavouriteCount = selectors.selectTotal;
export const selectFavouriteById = selectors.selectById;
export const selectIsFavourite = (state: WithFavourites, id: number) =>
  state.favourites.entities[id] !== undefined;
