import {
    createContext,
    useCallback,
    useContext,
    useMemo,
    useReducer,} from "react";

    import {
        cartReducer,
        initialCart,
    } from "./cartReducer";
    
    const CartContext= createContext(null);

   export function CartProvider({ children }) {
  const [items, dispatch] = useReducer(
    cartReducer,
    initialCart
  );

  const add = useCallback((product) => {
    dispatch({
      type: "add",
      product,
    });
  }, []);

  const remove = useCallback((id) => {
    dispatch({
      type: "remove",
      id,
    });
  }, []);

  const setQty = useCallback((id, qty) => {
    dispatch({
      type: "setQty",
      id,
      qty,
    });
  }, []);

  const value = useMemo(
    () => ({
      items,
      add,
      remove,
      setQty,
    }),
    [items, add, remove, setQty]
  );

  return (
    <CartContext.Provider value={value}>
      {children}
    </CartContext.Provider>
  );
}

export function  useCart(){
    const context=useContext(CartContext);
    if (context===null){
        throw new Error(
            "useCart must be used inside a CartProvider"
        );
    }
    return context;
}