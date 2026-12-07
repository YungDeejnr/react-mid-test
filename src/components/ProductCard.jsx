import { memo } from "react";

// Tracks when a product card renders
function trackRender(productId) {
  console.log("Product card rendered:", productId);
}

function ProductCard({
  product,
  isFavorite,
  onToggleFavorite,
  addToCart,
}) {
  // Keep this tracking line
  trackRender(product.id);

  return (
    <div className="product-card">
      <h3>{product.name}</h3>

      <p>Price: ${product.price}</p>

      <button onClick={() => addToCart(product)}>
        Add to Cart
      </button>

      <button onClick={() => onToggleFavorite(product.id)}>
            {isFavorite ? "Remove from Favorites" : "Add to Favorites"}
      </button>
    </div>
  );
}

export default memo(ProductCard);