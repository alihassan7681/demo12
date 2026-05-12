import { createContext, useCallback, useContext, useEffect, useMemo, useState } from "react";

const CART_KEY = "shoes_cart";

function loadCart() {
  try {
    const raw = localStorage.getItem(CART_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

const CartContext = createContext(null);

function cartLineKey(productId, size) {
  return `${productId}__${size}`;
}

export function CartProvider({ children }) {
  const [cart, setCart] = useState(loadCart);

  useEffect(() => {
    localStorage.setItem(CART_KEY, JSON.stringify(cart));
  }, [cart]);

  const addToCart = useCallback((product, size, quantity = 1) => {
    if (!product?._id || !size) return;
    const unit =
      product.discountPrice != null && product.discountPrice !== ""
        ? Number(product.discountPrice)
        : Number(product.price);
    setCart((prev) => {
      const idx = prev.findIndex((l) => l.productId === product._id && l.size === size);
      if (idx >= 0) {
        const next = [...prev];
        next[idx] = {
          ...next[idx],
          quantity: next[idx].quantity + quantity,
        };
        return next;
      }
      return [
        ...prev,
        {
          productId: product._id,
          size,
          quantity,
          price: unit,
          product: {
            _id: product._id,
            name: product.name,
            brand: product.brand,
            images: product.images || [],
          },
        },
      ];
    });
  }, []);

  const removeFromCart = useCallback((productId, size) => {
    setCart((prev) => prev.filter((l) => !(l.productId === productId && l.size === size)));
  }, []);

  const updateQuantity = useCallback((productId, size, quantity) => {
    const q = Math.max(1, Number(quantity) || 1);
    setCart((prev) =>
      prev.map((l) => (l.productId === productId && l.size === size ? { ...l, quantity: q } : l))
    );
  }, []);

  const clearCart = useCallback(() => setCart([]), []);

  const cartTotal = useMemo(
    () => cart.reduce((sum, l) => sum + l.price * l.quantity, 0),
    [cart]
  );

  const cartCount = useMemo(() => cart.reduce((n, l) => n + l.quantity, 0), [cart]);

  const value = useMemo(
    () => ({
      cart,
      addToCart,
      removeFromCart,
      updateQuantity,
      clearCart,
      cartTotal,
      cartCount,
      cartLineKey,
    }),
    [cart, addToCart, removeFromCart, updateQuantity, clearCart, cartTotal, cartCount]
  );

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}

export function useCart() {
  const ctx = useContext(CartContext);
  if (!ctx) throw new Error("useCart must be used within CartProvider");
  return ctx;
}
