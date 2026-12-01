
jest.mock('react-native-keychain', () => {
  let store = {};
  return {
    ACCESSIBLE: {
      WHEN_UNLOCKED_THIS_DEVICE_ONLY: 'AccessibleWhenUnlockedThisDeviceOnly',
    },
    setGenericPassword: jest.fn(async (username, password, options = {}) => {
      store[options.service ?? 'default'] = { username, password };
      return { service: options.service, storage: 'mock' };
    }),
    getGenericPassword: jest.fn(async (options = {}) => {
      return store[options.service ?? 'default'] ?? false;
    }),
    resetGenericPassword: jest.fn(async (options = {}) => {
      delete store[options.service ?? 'default'];
      return true;
    }),
    __reset: () => {
      store = {};
    },
  };
});

// AsyncStorage ships an in-memory mock for Jest
jest.mock('@react-native-async-storage/async-storage', () =>
  require('@react-native-async-storage/async-storage/jest'),
);
