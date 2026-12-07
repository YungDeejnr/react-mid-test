
import { useCart } from "../state/CartContext";

function Cart() {
  const { items, remove, setQty } = useCart();

  if (items.length === 0) {
    return (
      <div>
        <h2>Your Cart</h2>
        <p>Your cart is empty.</p>
      </div>
    );
  }

  return (
    <div>
      <h2>Your Cart</h2>

      {items.map((item) => (
        <div key={item.id}>
          <h3>{item.name}</h3>

          <p>Price: ${item.price}</p>

          <label>
            Quantity:{" "}
            <input
              type="number"
              min="1"
              value={item.qty}
              onChange={(e) =>
                setQty(item.id, Number(e.target.value))
              }
            />
          </label>

          <p>Subtotal: ${item.price * item.qty}</p>

          <button onClick={() => remove(item.id)}>
            Remove
          </button>
        </div>
      ))}
    </div>
  );
}

export default Cart;
