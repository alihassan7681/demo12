import { createContext, useCallback, useContext, useEffect, useMemo, useState } from "react";
import toast from "react-hot-toast";
import api, { getStoredToken, setStoredToken } from "../api/axios.js";

const USER_KEY = "shoes_user";

const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const [user, setUser] = useState(() => {
    try {
      const raw = localStorage.getItem(USER_KEY);
      return raw ? JSON.parse(raw) : null;
    } catch {
      return null;
    }
  });
  const [token, setToken] = useState(getStoredToken());
  const [bootstrapping, setBootstrapping] = useState(!!getStoredToken());

  const persistUser = useCallback((u) => {
    if (u) localStorage.setItem(USER_KEY, JSON.stringify(u));
    else localStorage.removeItem(USER_KEY);
    setUser(u);
  }, []);

  const loadMe = useCallback(async () => {
    const t = getStoredToken();
    if (!t) {
      setBootstrapping(false);
      return;
    }
    try {
      const { data } = await api.get("/auth/me");
      if (data?.success && data.data) persistUser(data.data);
    } catch {
      setStoredToken(null);
      setToken(null);
      persistUser(null);
    } finally {
      setBootstrapping(false);
    }
  }, [persistUser]);

  useEffect(() => {
    loadMe();
  }, [loadMe]);

  const login = useCallback(
    async (email, password) => {
      try {
        const { data } = await api.post("/auth/login", { email, password });
        if (!data?.success) throw new Error(data?.message || "Login failed");
        const { user: u, token: tok } = data.data;
        setStoredToken(tok);
        setToken(tok);
        persistUser(u);
        toast.success("Welcome back!");
        return u;
      } catch (e) {
        const msg = e.response?.data?.message || e.message || "Login failed";
        throw new Error(msg);
      }
    },
    [persistUser]
  );

  const register = useCallback(
    async (name, email, password) => {
      try {
        const { data } = await api.post("/auth/register", { name, email, password });
        if (!data?.success) throw new Error(data?.message || "Registration failed");
        const { user: u, token: tok } = data.data;
        setStoredToken(tok);
        setToken(tok);
        persistUser(u);
        toast.success("Account created!");
        return u;
      } catch (e) {
        const msg = e.response?.data?.message || e.message || "Registration failed";
        throw new Error(msg);
      }
    },
    [persistUser]
  );

  const logout = useCallback(async () => {
    try {
      await api.post("/auth/logout");
    } catch {
      /* ignore */
    }
    setStoredToken(null);
    setToken(null);
    persistUser(null);
    toast.success("Logged out");
  }, [persistUser]);

  const refreshUser = useCallback(async () => {
    try {
      const { data } = await api.get("/auth/me");
      if (data?.success && data.data) persistUser(data.data);
    } catch {
      /* ignore */
    }
  }, [persistUser]);

  const value = useMemo(
    () => ({
      user,
      token,
      bootstrapping,
      isAuthenticated: !!user && !!token,
      isAdmin: user?.role === "admin",
      login,
      register,
      logout,
      refreshUser,
      setUser: persistUser,
    }),
    [user, token, bootstrapping, login, register, logout, refreshUser, persistUser]
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error("useAuth must be used within AuthProvider");
  return ctx;
}
