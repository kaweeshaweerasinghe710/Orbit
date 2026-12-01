import AsyncStorage from '@react-native-async-storage/async-storage';
import type { FavouriteArticle } from '../store/favouritesSlice';


export const favouritesKey = (userId: number) => `orbit/favourites/v1/${userId}`;

const isFavourite = (value: unknown): value is FavouriteArticle => {
  if (typeof value !== 'object' || value === null) {
    return false;
  }
  const v = value as Record<string, unknown>;
  return (
    typeof v.id === 'number' &&
    typeof v.title === 'string' &&
    typeof v.url === 'string' &&
    typeof v.savedAt === 'string'
  );
};

export const favouritesStorage = {
  /** Returns [] for missing or corrupted data instead of throwing. */
  async load(userId: number): Promise<FavouriteArticle[]> {
    const raw = await AsyncStorage.getItem(favouritesKey(userId));
    if (!raw) {
      return [];
    }
    try {
      const parsed: unknown = JSON.parse(raw);
      return Array.isArray(parsed) ? parsed.filter(isFavourite) : [];
    } catch {
      return [];
    }
  },

  async save(userId: number, favourites: FavouriteArticle[]): Promise<void> {
    await AsyncStorage.setItem(favouritesKey(userId), JSON.stringify(favourites));
  },
};
