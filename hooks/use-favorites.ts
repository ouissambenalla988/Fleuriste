import { useState, useEffect, useCallback } from "react";
import type { Product } from "@/lib/data";

export function useFavorites() {
  const [favorites, setFavorites] = useState<Product[]>([]);
  const [isMounted, setIsMounted] = useState(false);

  // Load favorites on mount
  useEffect(() => {
    setIsMounted(true);
    loadFavorites();
  }, []);

  const loadFavorites = useCallback(() => {
    try {
      const savedFavorites = localStorage.getItem("favorites");
      if (savedFavorites) {
        setFavorites(JSON.parse(savedFavorites));
      } else {
        setFavorites([]);
      }
    } catch (error) {
      console.error("Error loading favorites:", error);
      setFavorites([]);
    }
  }, []);

  // Listen for storage changes from other tabs/windows
  useEffect(() => {
    const handleStorageChange = () => {
      loadFavorites();
    };

    window.addEventListener("storage", handleStorageChange);
    return () => window.removeEventListener("storage", handleStorageChange);
  }, [loadFavorites]);

  // Listen for custom favorites update event
  useEffect(() => {
    const handleFavoritesUpdated = () => {
      loadFavorites();
    };

    window.addEventListener("favoritesUpdated", handleFavoritesUpdated);
    return () => window.removeEventListener("favoritesUpdated", handleFavoritesUpdated);
  }, [loadFavorites]);

  const addFavorite = useCallback((product: Product) => {
    try {
      const savedFavorites = localStorage.getItem("favorites");
      let favorites: Product[] = [];
      
      if (savedFavorites) {
        favorites = JSON.parse(savedFavorites);
      }

      const isFavorited = favorites.some((fav) => fav.id === product.id);
      if (isFavorited) return;

      const updated = [...favorites, product];
      localStorage.setItem("favorites", JSON.stringify(updated));
      setFavorites(updated);
      // Dispatch custom event for real-time sync
      window.dispatchEvent(new Event("favoritesUpdated"));
    } catch (error) {
      console.error("Error adding favorite:", error);
    }
  }, []);

  const removeFavorite = useCallback((productId: number) => {
    try {
      const savedFavorites = localStorage.getItem("favorites");
      if (!savedFavorites) return;

      const favorites: Product[] = JSON.parse(savedFavorites);
      const updated = favorites.filter((fav) => fav.id !== productId);
      localStorage.setItem("favorites", JSON.stringify(updated));
      setFavorites(updated);
      // Dispatch custom event for real-time sync
      window.dispatchEvent(new Event("favoritesUpdated"));
    } catch (error) {
      console.error("Error removing favorite:", error);
    }
  }, []);

  const toggleFavorite = useCallback((product: Product) => {
    try {
      const savedFavorites = localStorage.getItem("favorites");
      let favorites: Product[] = [];
      
      if (savedFavorites) {
        favorites = JSON.parse(savedFavorites);
      }

      const isFavorited = favorites.some((fav) => fav.id === product.id);
      let updated: Product[];

      if (isFavorited) {
        updated = favorites.filter((fav) => fav.id !== product.id);
      } else {
        updated = [...favorites, product];
      }

      localStorage.setItem("favorites", JSON.stringify(updated));
      setFavorites(updated);
      // Dispatch custom event for real-time sync
      window.dispatchEvent(new Event("favoritesUpdated"));
    } catch (error) {
      console.error("Error toggling favorite:", error);
    }
  }, []);

  const isFavorited = useCallback((productId: number) => {
    return favorites.some((fav) => fav.id === productId);
  }, [favorites]);

  const clearAllFavorites = useCallback(() => {
    try {
      setFavorites([]);
      localStorage.removeItem("favorites");
      window.dispatchEvent(new Event("favoritesUpdated"));
    } catch (error) {
      console.error("Error clearing favorites:", error);
    }
  }, []);

  return {
    favorites,
    addFavorite,
    removeFavorite,
    toggleFavorite,
    isFavorited,
    clearAllFavorites,
    isMounted,
    refreshFavorites: loadFavorites,
  };
}
