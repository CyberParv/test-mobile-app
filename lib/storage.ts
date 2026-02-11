import AsyncStorage from "@react-native-async-storage/async-storage";

export const storageGet = async <T>(key: string): Promise<T | null> => {
  const value = await AsyncStorage.getItem(key);
  return value ? (JSON.parse(value) as T) : null;
};

export const storageSet = async (key: string, value: unknown): Promise<void> => {
  await AsyncStorage.setItem(key, JSON.stringify(value));
};

export const storageRemove = async (key: string): Promise<void> => {
  await AsyncStorage.removeItem(key);
};
