import { createContext, useCallback, useContext, useEffect, useMemo, useState } from "react";

const FAVORITES_KEY = "shoes_favorites";

function loadIds() {
  try {
    const raw = localStorage.getItem(FAVORITES_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed.map(String) : [];
  } catch {
    return [];
  }
}

const FavoritesContext = createContext(null);

export function FavoritesProvider({ children }) {
  const [ids, setIds] = useState(loadIds);

  useEffect(() => {
    localStorage.setItem(FAVORITES_KEY, JSON.stringify(ids));
  }, [ids]);

  const isFavorite = useCallback((productId) => ids.includes(String(productId)), [ids]);

  const addFavorite = useCallback((productId) => {
    const id = String(productId);
    setIds((prev) => (prev.includes(id) ? prev : [...prev, id]));
  }, []);

  const removeFavorite = useCallback((productId) => {
    const id = String(productId);
    setIds((prev) => prev.filter((x) => x !== id));
  }, []);

  const toggleFavorite = useCallback((productId) => {
    const id = String(productId);
    setIds((prev) => (prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]));
  }, []);

  const favoriteCount = ids.length;

  const value = useMemo(
    () => ({
      ids,
      favoriteCount,
      isFavorite,
      addFavorite,
      removeFavorite,
      toggleFavorite,
    }),
    [ids, favoriteCount, isFavorite, addFavorite, removeFavorite, toggleFavorite]
  );

  return <FavoritesContext.Provider value={value}>{children}</FavoritesContext.Provider>;
}

export function useFavorites() {
  const ctx = useContext(FavoritesContext);
  if (!ctx) throw new Error("useFavorites must be used within FavoritesProvider");
  return ctx;
}
