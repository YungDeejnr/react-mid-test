
import { useState } from "react";
import { CartProvider, useCart } from "./state/CartContext";
import ProductList from "./components/ProductList";
import Cart from "./components/Cart";
import Tabs from "./components/Tabs";
import ErrorBoundary from "./components/ErrorBoundary";

function ShopTabs() {
  const [activeTab, setActiveTab] = useState("products");
  const { items } = useCart();

  const totalQuantity = items.reduce(
    (total, item) => total + item.qty,
    0
  );

  return (
    <Tabs value={activeTab} onValueChange={setActiveTab}>
      <Tabs.List>
        <Tabs.Tab value="products">Products</Tabs.Tab>
        <Tabs.Tab value="cart">
          Cart ({totalQuantity})
        </Tabs.Tab>
      </Tabs.List>

      <Tabs.Panel value="products">
        <ProductList />
      </Tabs.Panel>

      <Tabs.Panel value="cart">
        <Cart />
      </Tabs.Panel>
    </Tabs>
  );
}

function App() {
  return (
    <CartProvider>
      <ErrorBoundary
        fallback={(error, reset) => (
          <div>
            <h2>Something went wrong</h2>
            <p>{error.message}</p>
            <button onClick={reset}>Try Again</button>
          </div>
        )}
      >
        <h1>React Shop</h1>
        <ShopTabs />
      </ErrorBoundary>
    </CartProvider>
  );
}

export default App;
