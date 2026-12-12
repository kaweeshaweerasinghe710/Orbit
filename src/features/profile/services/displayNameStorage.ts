import AsyncStorage from '@react-native-async-storage/async-storage';


export const displayNameKey = (userId: number) => `orbit/display-name/v1/${userId}`;

export const displayNameStorage = {
  async load(userId: number): Promise<string | null> {
    const stored = await AsyncStorage.getItem(displayNameKey(userId));
    const trimmed = stored?.trim();
    return trimmed ? trimmed : null;
  },

  async save(userId: number, displayName: string | null): Promise<void> {
    if (displayName) {
      await AsyncStorage.setItem(displayNameKey(userId), displayName);
    } else {
      await AsyncStorage.removeItem(displayNameKey(userId));
    }
  },
};
