import React, { createContext, PropsWithChildren, useCallback, useContext, useEffect, useMemo, useState } from "react";
import * as SecureStore from "expo-secure-store";
import api from "@/lib/api";

export type AuthUser = {
  id: string;
  email: string;
  name?: string;
};

export type AuthContextValue = {
  user: AuthUser | null;
  token: string | null;
  loading: boolean;
  login: (email: string, password: string) => Promise<void>;
  signup: (email: string, password: string, name?: string) => Promise<void>;
  logout: () => Promise<void>;
};

const AuthContext = createContext<AuthContextValue | undefined>(undefined);

const TOKEN_KEY = "auth_token";

const AuthProvider = ({ children }: PropsWithChildren) => {
  const [user, setUser] = useState<AuthUser | null>(null);
  const [token, setToken] = useState<string | null>(null);
  const [loading, setLoading] = useState(true);

  const bootstrap = useCallback(async () => {
    setLoading(true);
    const storedToken = await SecureStore.getItemAsync(TOKEN_KEY);
    if (storedToken) {
      setToken(storedToken);
      try {
        const profile = await api.get("/api/users/me/profile");
        setUser(profile.data);
      } catch {
        await SecureStore.deleteItemAsync(TOKEN_KEY);
        setToken(null);
        setUser(null);
      }
    }
    setLoading(false);
  }, []);

  useEffect(() => {
    bootstrap();
  }, [bootstrap]);

  const login = useCallback(async (email: string, password: string) => {
    const response = await api.post("/api/auth/login", { email, password });
    const nextToken = response.data?.token ?? response.data?.accessToken;
    if (nextToken) {
      await SecureStore.setItemAsync(TOKEN_KEY, nextToken);
      setToken(nextToken);
    }
    if (response.data?.user) {
      setUser(response.data.user);
    }
  }, []);

  const signup = useCallback(async (email: string, password: string, name?: string) => {
    await api.post("/api/auth/register", { email, password, name });
    await login(email, password);
  }, [login]);

  const logout = useCallback(async () => {
    try {
      await api.post("/api/auth/logout");
    } catch {
      // ignore logout failures
    }
    await SecureStore.deleteItemAsync(TOKEN_KEY);
    setToken(null);
    setUser(null);
  }, []);

  const value = useMemo(
    () => ({ user, token, loading, login, signup, logout }),
    [user, token, loading, login, signup, logout]
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
};

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error("useAuth must be used within AuthProvider");
  }
  return context;
};

export default AuthProvider;
export { AuthProvider };
