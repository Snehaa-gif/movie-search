import { createContext, useContext, useEffect, useState } from "react";

/**
 * Favourites are stored as an object keyed by IMDb ID, e.g. { tt0372784: { Title, Year, Poster, ... } }.
 * This makes adding, removing and checking a favourite simple, and it is saved in localStorage.
 */
const FavoritesContext = createContext(null);
const STORAGE_KEY = "moviefinder-favorites";

function loadFavorites() {
  try {
    return JSON.parse(localStorage.getItem(STORAGE_KEY)) || {};
  } catch {
    return {};
  }
}

export function FavoritesProvider({ children }) {
  const [favorites, setFavorites] = useState(loadFavorites);

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(favorites));
  }, [favorites]);

  const isFavorite = (id) => Boolean(favorites[id]);

  const toggleFavorite = (movie) => {
    setFavorites((current) => {
      const next = { ...current };
      if (next[movie.imdbID]) {
        delete next[movie.imdbID];
      } else {
        // keep only what the cards need
        const { imdbID, Title, Year, Type, Poster } = movie;
        next[imdbID] = { imdbID, Title, Year, Type, Poster };
      }
      return next;
    });
  };

  const value = {
    favoritesList: Object.values(favorites),
    favoritesCount: Object.keys(favorites).length,
    isFavorite,
    toggleFavorite,
  };

  return <FavoritesContext.Provider value={value}>{children}</FavoritesContext.Provider>;
}

// eslint-disable-next-line react-refresh/only-export-components
export function useFavorites() {
  const context = useContext(FavoritesContext);
  if (!context) throw new Error("useFavorites must be used inside FavoritesProvider");
  return context;
}
