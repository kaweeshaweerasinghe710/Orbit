import AsyncStorage from '@react-native-async-storage/async-storage';
import { setupStore } from '../../../../store';
import { login, logout } from '../../../auth/store/authThunks';
import type { AuthUser } from '../../../auth/types';
import { displayNameKey } from '../../services/displayNameStorage';
import { displayNameSchema } from '../../validation/displayNameSchema';
import {
  displayNameChanged,
  selectDisplayName,
  selectGreetingName,
} from '../profileSlice';

const user: AuthUser = {
  id: 7,
  username: 'emilys',
  firstName: 'Emily',
  lastName: 'Johnson',
  email: 'emily@example.com',
};

const signIn = () => login.fulfilled(user, 'req', { username: 'emilys', password: 'x' });
const flush = () => new Promise<void>(resolve => setTimeout(resolve, 0));

beforeEach(async () => {
  await AsyncStorage.clear();
});

describe('display name', () => {
  it('greets with the first name until a display name is set', async () => {
    const store = setupStore();
    store.dispatch(signIn());
    await flush();
    expect(selectGreetingName(store.getState())).toBe('Emily');

    store.dispatch(displayNameChanged('  Kaweesha  '));
    expect(selectGreetingName(store.getState())).toBe('Kaweesha');
  });

  it('persists per user and restores it on the next sign-in', async () => {
    const store = setupStore();
    store.dispatch(signIn());
    await flush();
    store.dispatch(displayNameChanged('Kaweesha'));
    await flush();
    await expect(AsyncStorage.getItem(displayNameKey(user.id))).resolves.toBe('Kaweesha');

    // Logging out hides it, signing back in brings it back.
    await store.dispatch(logout());
    expect(selectDisplayName(store.getState())).toBeNull();

    store.dispatch(signIn());
    await flush();
    expect(selectGreetingName(store.getState())).toBe('Kaweesha');
  });

  it('resetting removes the saved value', async () => {
    const store = setupStore();
    store.dispatch(signIn());
    await flush();
    store.dispatch(displayNameChanged('Kaweesha'));
    store.dispatch(displayNameChanged(null));
    await flush();
    await expect(AsyncStorage.getItem(displayNameKey(user.id))).resolves.toBeNull();
    expect(selectGreetingName(store.getState())).toBe('Emily');
  });
});

describe('displayNameSchema', () => {
  const validate = (displayName: string) => displayNameSchema.safeParse({ displayName });

  it('accepts names with spaces, hyphens and apostrophes', () => {
    expect(validate('Kaweesha').success).toBe(true);
    expect(validate("Anne-Marie O'Neil").success).toBe(true);
  });

  it('rejects blank, too short, too long and non-letter names', () => {
    expect(validate('   ').error?.issues[0].message).toBe('Display name is required');
    expect(validate('K').success).toBe(false);
    expect(validate('K'.repeat(31)).success).toBe(false);
    expect(validate('Kaweesha123').success).toBe(false);
  });
});
