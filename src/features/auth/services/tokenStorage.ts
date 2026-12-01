import * as Keychain from 'react-native-keychain';
import type { AuthTokens, AuthUser } from '../types';

/**
 * Secure session storage backed by iOS Keychain / Android Keystore.
 * Tokens are never written to AsyncStorage/MMKV or kept in Redux.
 * A copy of the profile is stored alongside so the app can open
 * signed-in while offline.
 */
const SERVICE = 'com.orbit.auth';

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
    const ok = await Keychain.setGenericPassword(
      session.user.username,
      JSON.stringify(session),
      {
        service: SERVICE,
        accessible: Keychain.ACCESSIBLE.WHEN_UNLOCKED_THIS_DEVICE_ONLY,
      },
    );
    if (!ok) {
      throw new Error('Could not save your session securely.');
    }
  },

  async load(): Promise<StoredSession | null> {
    const credentials = await Keychain.getGenericPassword({ service: SERVICE });
    if (!credentials) {
      return null;
    }
    try {
      const parsed: unknown = JSON.parse(credentials.password);
      return isStoredSession(parsed) ? parsed : null;
    } catch {
      return null;
    }
  },

  async clear(): Promise<void> {
    await Keychain.resetGenericPassword({ service: SERVICE });
  },
};
