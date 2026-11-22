import {
  useCallback,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from "react";

import { CartContext, type CartItem } from "./CartContext";

const STORAGE_KEY = "veg-market-cart";

interface CartProviderProps {
  children: ReactNode;
}

export const CartProvider = ({ children }: CartProviderProps) => {
  // Initialize cart from localStorage
  const [cartItems, setCartItems] = useState<CartItem[]>(() => {
    try {
      const savedCart = localStorage.getItem(STORAGE_KEY);

      return savedCart ? JSON.parse(savedCart) : [];
    } catch (error) {
      console.error("Failed to load cart:", error);
      return [];
    }
  });

  // Persist cart whenever items change
  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(cartItems));
    } catch (error) {
      console.error("Failed to save cart:", error);
    }
  }, [cartItems]);

  // Add product to cart
  const addToCart = useCallback((item: CartItem) => {
    setCartItems((prevItems) => {
      const existingItem = prevItems.find(
        (cartItem) => cartItem.id === String(item.id),
      );

      if (existingItem) {
        return prevItems.map((cartItem) =>
          cartItem.id === String(item.id)
            ? {
                ...cartItem,
                quantity: cartItem.quantity + item.quantity,
              }
            : cartItem,
        );
      }

      return [
        ...prevItems,
        {
          ...item,
          id: String(item.id),
        },
      ];
    });
  }, []);

  // Remove product from cart
  const removeFromCart = useCallback((id: string) => {
    setCartItems((prevItems) =>
      prevItems.filter((item) => item.id !== String(id)),
    );
  }, []);

  // Update product quantity
  const updateQuantity = useCallback((id: string, quantity: number) => {
    if (quantity <= 0) {
      setCartItems((prevItems) =>
        prevItems.filter((item) => item.id !== String(id)),
      );
      return;
    }

    setCartItems((prevItems) =>
      prevItems.map((item) =>
        item.id === String(id) ? { ...item, quantity } : item,
      ),
    );
  }, []);

  // Clear entire cart
  const clearCart = useCallback(() => {
    setCartItems([]);
  }, []);

  // Calculate total cart quantity
  const cartCount = useMemo(
    () => cartItems.reduce((total, item) => total + item.quantity, 0),
    [cartItems],
  );

  // Context value
  const value = useMemo(
    () => ({
      cartItems,
      cartCount,
      addToCart,
      removeFromCart,
      updateQuantity,
      clearCart,
    }),
    [
      cartItems,
      cartCount,
      addToCart,
      removeFromCart,
      updateQuantity,
      clearCart,
    ],
  );

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
};
