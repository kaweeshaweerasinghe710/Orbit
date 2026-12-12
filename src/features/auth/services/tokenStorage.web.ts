import type { AuthTokens, AuthUser } from '../types';


const KEY = 'com.orbit.auth';

// The project's TS config has no DOM lib (it targets React Native),
// so describe just the slice of the Web Storage API used here.
type WebStorage = {
  getItem(key: string): string | null;
  setItem(key: string, value: string): void;
  removeItem(key: string): void;
};
const storage = (globalThis as unknown as { localStorage: WebStorage })
  .localStorage;

export type StoredSession = AuthTokens & { user: AuthUser };

const isStoredSession = (value: unknown): value is StoredSession => {
  if (typeof value !== 'object' || value === null) {
    return false;
  }
  const v = value as Record<string, unknown>;
  return (
    typeof v.accessToken === 'string' &&
    typeof v.refreshToken === 'string' &&
    typeof v.user === 'object' &&
    v.user !== null
  );
};

export const tokenStorage = {
  async save(session: StoredSession): Promise<void> {
    storage.setItem(KEY, JSON.stringify(session));
  },

  async load(): Promise<StoredSession | null> {
    const raw = storage.getItem(KEY);
    if (!raw) {
      return null;
    }
    try {
      const parsed: unknown = JSON.parse(raw);
      return isStoredSession(parsed) ? parsed : null;
    } catch {
      return null;
    }
  },

  async clear(): Promise<void> {
    storage.removeItem(KEY);
  },
};
