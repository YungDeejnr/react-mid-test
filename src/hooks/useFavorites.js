
import { useCallback, useRef, useState } from "react";
import { saveFavorite } from "../api";

export default function useFavorites(initialFavorites = []) {
  const initialFavoritesRef = useRef(
    new Set(initialFavorites)
  );

  const [favorites, setFavorites] = useState(
    () => new Set(initialFavorites)
  );

  const [error, setError] = useState(null);

  const favoritesRef = useRef(
    new Set(initialFavorites)
  );

  const operationsRef = useRef([]);

  // Rebuild favorites using all successful and pending operations.
  function updateFavorites() {
    const updatedFavorites = new Set(
      initialFavoritesRef.current
    );

    for (const operation of operationsRef.current) {
      if (operation.status === "failed") continue;

      if (operation.next) {
        updatedFavorites.add(operation.id);
      } else {
        updatedFavorites.delete(operation.id);
      }
    }

    favoritesRef.current = updatedFavorites;
    setFavorites(updatedFavorites);
  }

  const toggle = useCallback(async (id) => {
    const next = !favoritesRef.current.has(id);

    const operation = {
      id,
      next,
      status: "pending",
    };

    operationsRef.current.push(operation);

    // Update the interface immediately.
    updateFavorites();

    try {
      await saveFavorite(id, next);

      operation.status = "success";
    } catch (err) {
      operation.status = "failed";

      setError(err);

      // Undo only the failed operation.
      updateFavorites();
    }
  }, []);

  return {
    favorites,
    toggle,
    error,
  };
}
