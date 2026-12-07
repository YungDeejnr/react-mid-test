import { useEffect, useState } from "react";
import { searchProducts } from "../api";

export default function useProducts(query) {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  useEffect(() => {
    const controller = new AbortController();

    setLoading(true);
    setError(null);

    searchProducts(query, controller.signal)
      .then((results) => {
        if (controller.signal.aborted) {
          return;
        }

        setProducts(results);
      })
      .catch((err) => {
        if (err.name === "AbortError") {
          return;
        }

        setError(err);
        setProducts([]);
      })
      .finally(() => {
        if (!controller.signal.aborted) {
          setLoading(false);
        }
      });

    return () => {
      controller.abort();
    };
  }, [query]);

  return {
    products,
    loading,
    error,
  };
}