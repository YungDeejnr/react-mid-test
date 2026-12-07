import { useState } from "react";

import ProductCard from "./ProductCard";

import useProducts from "../hooks/useProducts";
import useFavorites from "../hooks/useFavorites";
import useDebouncedValue from "../hooks/useDebouncedValue";

import { useCart } from "../state/CartContext";

function ProductList() {
  const [query, setQuery] = useState("");

  // Delay search updates by 300ms
  const debouncedQuery = useDebouncedValue(query, 300);

  // Get products from API
  const {
    products,
    loading,
    error,
  } = useProducts(debouncedQuery);

  // Manage favorites
  const {
    favorites,
    toggle,
    error: favoriteError,
  } = useFavorites();

  // Get cart functions
  const { items, add } = useCart();

  return (
    <div>
      <h2>Our Products</h2>

      <p>Cart items: {items.length}</p>

      <input
        type="text"
        placeholder="Search products..."
        value={query}
        onChange={(event) => setQuery(event.target.value)}
      />

      {loading && <p>Loading products...</p>}

      {error && <p>Error: {error.message}</p>}

      {favoriteError && (
        <p>Error: {favoriteError.message}</p>
      )}

      <div className="product-list">
        {products.map((product) => (
          <ProductCard
            key={product.id}
            product={product}
            isFavorite={favorites.has(product.id)}
            onToggleFavorite={toggle}
            addToCart={add}
          />
        ))}
      </div>
    </div>
  );
}

export default ProductList;