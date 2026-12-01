import * as Keychain from 'react-native-keychain';
import { tokenStorage } from '../tokenStorage';

const session = {
  accessToken: 'access-123',
  refreshToken: 'refresh-456',
  user: {
    id: 1,
    username: 'emilys',
    firstName: 'Emily',
    lastName: 'Johnson',
    email: 'emily@example.com',
  },
};

beforeEach(() => {
  (Keychain as unknown as { __reset: () => void }).__reset();
  jest.clearAllMocks();
});

describe('tokenStorage', () => {
  it('saves the session to the Keychain and reads it back', async () => {
    await tokenStorage.save(session);
    expect(Keychain.setGenericPassword).toHaveBeenCalledWith(
      'emilys',
      JSON.stringify(session),
      expect.objectContaining({ service: 'com.orbit.auth' }),
    );
    await expect(tokenStorage.load()).resolves.toEqual(session);
  });

  it('returns null when nothing is stored', async () => {
    await expect(tokenStorage.load()).resolves.toBeNull();
  });

  it('returns null for corrupted data instead of throwing', async () => {
    await Keychain.setGenericPassword('x', 'not json', { service: 'com.orbit.auth' });
    await expect(tokenStorage.load()).resolves.toBeNull();
  });

  it('clears the session on logout', async () => {
    await tokenStorage.save(session);
    await tokenStorage.clear();
    await expect(tokenStorage.load()).resolves.toBeNull();
  });
});
