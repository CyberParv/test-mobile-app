import React, { ReactNode } from 'react';
import { render, RenderOptions } from '@testing-library/react-native';
import { ToastProvider } from '../../providers/ToastProvider';

// Create a lightweight mock Auth context/provider for tests so components can consume a consistent API
type AuthShape = {
  user: { id: string; name: string } | null;
  signIn: jest.Mock<any, any>;
  signOut: jest.Mock<any, any>;
};

const TestAuthContext = React.createContext<AuthShape | undefined>(undefined);

export const TestAuthProvider = ({ children, initialUser = null }: { children: ReactNode; initialUser?: AuthShape['user'] }) => {
  const auth = {
    user: initialUser,
    signIn: jest.fn().mockResolvedValue(true),
    signOut: jest.fn().mockResolvedValue(true)
  } as AuthShape;

  return <TestAuthContext.Provider value={auth as AuthShape}>{children}</TestAuthContext.Provider>;
};

// Helper that wraps the component under test in Auth + Toast providers
export const renderWithProviders = (
  ui: React.ReactElement,
  { initialAuthUser = null, ...options }: { initialAuthUser?: AuthShape['user'] } & Omit<RenderOptions, 'wrapper'> = {}
) => {
  const Wrapper = ({ children }: { children?: ReactNode }) => (
    <TestAuthProvider initialUser={initialAuthUser}>
      <ToastProvider>{children}</ToastProvider>
    </TestAuthProvider>
  );

  return render(ui, { wrapper: Wrapper, ...options });
};

export * from '@testing-library/react-native';
