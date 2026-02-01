"use client";

import { useEffect } from "react";

/**
 * Composant global qui synchronise l'état des favoris
 * Place-le au niveau root pour assurer la synchronisation partout
 */
export function FavoriteSyncProvider() {
  useEffect(() => {
    // Sync favorites on page load
    const initializeFavorites = () => {
      try {
        const savedFavorites = localStorage.getItem("favorites");
        if (!savedFavorites) {
          localStorage.setItem("favorites", JSON.stringify([]));
        }
      } catch (error) {
        console.error("Error initializing favorites:", error);
      }
      
      // Dispatch event to notify all listeners
      window.dispatchEvent(new Event("favoritesUpdated"));
    };

    initializeFavorites();

    // Sync when window regains focus
    const handleFocus = () => {
      window.dispatchEvent(new Event("favoritesUpdated"));
    };

    window.addEventListener("focus", handleFocus);
    return () => window.removeEventListener("focus", handleFocus);
  }, []);

  return null;
}
