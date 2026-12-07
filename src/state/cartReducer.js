export const initialCart = [];

export function cartReducer(state, action) {
  switch (action.type) {
    case "add": {
      const product = action.product;

      const existingItem = state.find(
        (item) => item.id === product.id
      );

      if (existingItem) {
        return state.map((item) =>
          item.id === product.id
            ? { ...item, qty: item.qty + 1 }
            : item
        );
      }

      return [
        ...state,
        {
          ...product,
          qty: 1,
        },
      ];
    }

    case "remove":
      return state.filter(
        (item) => item.id !== action.id
      );

    case "setQty":
      if (action.qty <= 0) {
        return state.filter(
          (item) => item.id !== action.id
        );
      }

      return state.map((item) =>
        item.id === action.id
          ? { ...item, qty: action.qty }
          : item
      );

    default:
      return state;
  }
}

export function cartTotal(items) {
  return items.reduce(
    (total, item) => total + item.price * item.qty,
    0
  );
}

export function cartCount(items) {
  return items.reduce(
    (count, item) => count + item.qty,
    0
  );
}