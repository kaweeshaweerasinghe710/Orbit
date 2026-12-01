import type { Article } from '../../../news/types';
import {
  favouriteRemoved,
  favouritesCleared,
  favouritesHydrated,
  favouritesReducer,
  favouriteToggled,
  FavouritesState,
  initialFavouritesState,
  selectAllFavourites,
  selectIsFavourite,
  toFavourite,
} from '../favouritesSlice';

const article = (id: number): Article => ({
  id,
  title: `Article ${id}`,
  authors: [{ name: 'NASA' }],
  url: `https://example.com/${id}`,
  image_url: null,
  news_site: 'NASA',
  summary: 'Summary',
  published_at: '2026-11-30T12:00:00Z',
  updated_at: '2026-11-30T12:00:00Z',
  featured: false,
});

//Builds the action with a fixed timestamp so ordering is deterministic
const toggleAt = (a: Article, savedAt: string) => ({
  type: favouriteToggled.type,
  payload: toFavourite(a, savedAt),
});

const wrap = (favourites: FavouritesState) => ({ favourites });

describe('favouritesSlice', () => {
  it('adds an article the first time it is toggled', () => {
    const state = favouritesReducer(initialFavouritesState, favouriteToggled(article(1)));
    expect(selectIsFavourite(wrap(state), 1)).toBe(true);
    expect(state.entities[1]?.title).toBe('Article 1');
    expect(state.entities[1]?.savedAt).toEqual(expect.any(String));
  });

  it('removes it when toggled again', () => {
    let state = favouritesReducer(initialFavouritesState, favouriteToggled(article(1)));
    state = favouritesReducer(state, favouriteToggled(article(1)));
    expect(selectIsFavourite(wrap(state), 1)).toBe(false);
    expect(state.ids).toEqual([]);
  });

  it('stores only the snapshot fields, not the full article', () => {
    const state = favouritesReducer(initialFavouritesState, favouriteToggled(article(1)));
    expect(Object.keys(state.entities[1] ?? {}).sort()).toEqual(
      ['id', 'image_url', 'news_site', 'published_at', 'savedAt', 'summary', 'title', 'url'].sort(),
    );
  });

  it('lists the most recently saved first', () => {
    let state = favouritesReducer(initialFavouritesState, toggleAt(article(1), '2026-12-01T10:00:00Z'));
    state = favouritesReducer(state, toggleAt(article(2), '2026-12-01T11:00:00Z'));
    state = favouritesReducer(state, toggleAt(article(3), '2026-12-01T09:00:00Z'));
    expect(selectAllFavourites(wrap(state)).map(f => f.id)).toEqual([2, 1, 3]);
  });

  it('removes by id', () => {
    let state = favouritesReducer(initialFavouritesState, favouriteToggled(article(1)));
    state = favouritesReducer(state, favouriteToggled(article(2)));
    state = favouritesReducer(state, favouriteRemoved(1));
    expect(selectAllFavourites(wrap(state)).map(f => f.id)).toEqual([2]);
  });

  it('merges stored favourites on hydration without dropping new ones', () => {
    // Tapped just before storage finished loading:
    let state = favouritesReducer(initialFavouritesState, toggleAt(article(3), '2026-12-01T12:00:00Z'));
    state = favouritesReducer(
      state,
      favouritesHydrated([
        toFavourite(article(1), '2026-12-01T10:00:00Z'),
        toFavourite(article(2), '2026-12-01T11:00:00Z'),
      ]),
    );
    expect(selectAllFavourites(wrap(state)).map(f => f.id)).toEqual([3, 2, 1]);
  });

  it('clears everything on sign-out', () => {
    let state = favouritesReducer(initialFavouritesState, favouriteToggled(article(1)));
    state = favouritesReducer(state, favouritesCleared());
    expect(state.ids).toEqual([]);
  });
});
