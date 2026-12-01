import AsyncStorage from '@react-native-async-storage/async-storage';
import { setupStore } from '../../../../store';
import { login, logout } from '../../../auth/store/authThunks';
import type { AuthUser } from '../../../auth/types';
import type { Article } from '../../../news/types';
import { favouritesKey } from '../../services/favouritesStorage';
import { SAVE_DEBOUNCE_MS } from '../favouritesListeners';
import { favouriteToggled, selectAllFavourites, toFavourite } from '../favouritesSlice';



const user: AuthUser = {
  id: 7,
  username: 'emilys',
  firstName: 'Emily',
  lastName: 'Johnson',
  email: 'emily@example.com',
};

const article = (id: number): Article => ({
  id,
  title: `Article ${id}`,
  authors: [],
  url: `https://example.com/${id}`,
  image_url: null,
  news_site: 'NASA',
  summary: '',
  published_at: '2026-11-30T12:00:00Z',
  updated_at: '2026-11-30T12:00:00Z',
  featured: false,
});

const credentials = { username: 'emilys', password: 'emilyspass' };
const signIn = () => login.fulfilled(user, 'req', credentials);
const wait = (ms: number) => new Promise<void>(resolve => setTimeout(resolve, ms));
const afterSave = () => wait(SAVE_DEBOUNCE_MS + 50);

beforeEach(async () => {
  await AsyncStorage.clear();
});

describe('favourites persistence', () => {
  it('saves favourites and restores them in a new store (app restart)', async () => {
    const first = setupStore();
    first.dispatch(signIn());
    first.dispatch(favouriteToggled(article(1)));
    first.dispatch(favouriteToggled(article(2)));
    await afterSave();

    const restarted = setupStore();
    expect(selectAllFavourites(restarted.getState())).toHaveLength(0);
    restarted.dispatch(signIn());
    await afterSave();

    expect(selectAllFavourites(restarted.getState()).map(f => f.id).sort()).toEqual([1, 2]);
  });

  it('debounces rapid taps into a single write', async () => {
    const store = setupStore();
    store.dispatch(signIn());
    await afterSave();
    const spy = jest.spyOn(AsyncStorage, 'setItem');

    store.dispatch(favouriteToggled(article(1)));
    store.dispatch(favouriteToggled(article(2)));
    store.dispatch(favouriteToggled(article(1))); // un-favourite again
    await afterSave();

    expect(spy).toHaveBeenCalledTimes(1);
    const saved = JSON.parse((await AsyncStorage.getItem(favouritesKey(user.id))) ?? '[]');
    expect(saved.map((f: { id: number }) => f.id)).toEqual([2]);
    spy.mockRestore();
  });

  it('hides favourites on logout but keeps them in storage', async () => {
    await AsyncStorage.setItem(
      favouritesKey(user.id),
      JSON.stringify([toFavourite(article(5), '2026-12-01T10:00:00Z')]),
    );
    const store = setupStore();
    store.dispatch(signIn());
    await afterSave();
    expect(selectAllFavourites(store.getState())).toHaveLength(1);

    store.dispatch(logout.fulfilled(undefined, 'req'));
    expect(selectAllFavourites(store.getState())).toHaveLength(0);
    expect(await AsyncStorage.getItem(favouritesKey(user.id))).not.toBeNull();
  });

  it('ignores corrupted storage instead of crashing', async () => {
    await AsyncStorage.setItem(favouritesKey(user.id), '{not json');
    const store = setupStore();
    store.dispatch(signIn());
    await afterSave();
    expect(selectAllFavourites(store.getState())).toEqual([]);
  });
});
