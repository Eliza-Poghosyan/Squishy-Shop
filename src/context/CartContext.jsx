import { createContext, useState } from "react";

export const CartContext = createContext();

function CartProvider({ children }) {
  const [cart, setCart] = useState([]);

  const addToCart = (product) => {
    setCart((prev) => [...prev, product]);
  };

  const removeFromCart = (product) => {
    setCart((prev) => {
    const index = prev.findIndex(item => item.id === product.id);
    if (index === -1) return prev;
    return prev.filter((_, i) => i !== index);
  });
  };

  const cartCount = cart.length;

  const totalPrice = cart.reduce(
    (sum, product) => sum + product.price,
    0
  );

  const cartValue = {
    cart,
    addToCart,
    removeFromCart,
    cartCount,
    totalPrice,
  };

  return (
    <CartContext.Provider value={cartValue}>
      {children}
    </CartContext.Provider>
  );
}

export default CartProvider;