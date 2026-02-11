/* Jest setup for Expo + React Native testing */

// extend expect with jest-native matchers
require('@testing-library/jest-native/extend-expect');

// Mock AsyncStorage
jest.mock('@react-native-async-storage/async-storage', () => require('@react-native-async-storage/async-storage/jest/async-storage-mock'));

// Mock Expo SecureStore
jest.mock('expo-secure-store', () => ({
  getItemAsync: jest.fn(),
  setItemAsync: jest.fn(),
  deleteItemAsync: jest.fn()
}));

// Silence warning: Animated: `useNativeDriver` is not supported
jest.mock('react-native/Libraries/Animated/NativeAnimatedHelper');

// Mock react-navigation hooks used by components/screens
jest.mock('@react-navigation/native', () => {
  const actualNav = jest.requireActual('@react-navigation/native');
  return {
    ...actualNav,
    useNavigation: () => ({
      navigate: jest.fn(),
      goBack: jest.fn(),
      dispatch: jest.fn(),
      setOptions: jest.fn()
    }),
    useRoute: () => ({ params: {} }),
    NavigationContainer: ({ children }) => children
  };
});

// Provide a simple global fetch mock (can be overridden in tests)
global.fetch = global.fetch || jest.fn(() => Promise.resolve({ json: () => Promise.resolve({}) }));
