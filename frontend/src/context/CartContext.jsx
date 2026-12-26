import { createContext, useContext, useEffect, useState, useCallback } from "react";
import api from "../api/axios";
import { useAuth } from "./AuthContext";

const CartContext = createContext(null);

export function CartProvider({ children }) {
  const { user } = useAuth();
  const [cart, setCart] = useState([]); // [{ product, quantity }]
  const [loading, setLoading] = useState(false);

  const refreshCart = useCallback(async () => {
    if (!user) {
      setCart([]);
      return;
    }
    setLoading(true);
    try {
      const res = await api.get("/user/cart");
      setCart(res.data.cart.filter((item) => item.product));
    } catch {
      setCart([]);
    }
    setLoading(false);
  }, [user]);

  useEffect(() => {
    refreshCart();
  }, [refreshCart]);

  async function addToCart(productId, quantity = 1) {
    await api.post("/user/cart/add", { productId, quantity });
    await refreshCart();
  }

  async function updateQuantity(productId, quantity) {
    await api.post("/user/cart/update", { productId, quantity });
    await refreshCart();
  }

  async function removeFromCart(productId) {
    await api.post("/user/cart/remove", { productId });
    await refreshCart();
  }

  const itemCount = cart.reduce((sum, item) => sum + item.quantity, 0);
  const subtotal = cart.reduce((sum, item) => {
    const price =
      item.product.price - (item.product.price * (item.product.discount || 0)) / 100;
    return sum + price * item.quantity;
  }, 0);

  return (
    <CartContext.Provider
      value={{ cart, loading, itemCount, subtotal, addToCart, updateQuantity, removeFromCart, refreshCart }}
    >
      {children}
    </CartContext.Provider>
  );
}

export function useCart() {
  return useContext(CartContext);
}
