import {
  useCallback,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from "react";

import { WishlistContext, type WishlistItem } from "./WishlistContext";

const STORAGE_KEY = "veg-market-wishlist";

interface WishlistProviderProps {
  children: ReactNode;
}

export const WishlistProvider = ({ children }: WishlistProviderProps) => {
  // Initialize wishlist from localStorage
  const [wishlistItems, setWishlistItems] = useState<WishlistItem[]>(() => {
    try {
      const savedItems = localStorage.getItem(STORAGE_KEY);

      return savedItems ? JSON.parse(savedItems) : [];
    } catch (error) {
      console.error("Failed to load wishlist:", error);
      return [];
    }
  });

  // Save wishlist whenever items change
  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(wishlistItems));
    } catch (error) {
      console.error("Failed to save wishlist:", error);
    }
  }, [wishlistItems]);

  // Check if product exists in wishlist
  const isWishlisted = useCallback(
    (id: string | number) => {
      return wishlistItems.some((item) => item.id === String(id));
    },
    [wishlistItems],
  );

  // Add product to wishlist
  const addToWishlist = useCallback((product: WishlistItem) => {
    setWishlistItems((prevItems) => {
      const exists = prevItems.some((item) => item.id === String(product.id));

      if (exists) return prevItems;

      return [
        ...prevItems,
        {
          ...product,
          id: String(product.id),
        },
      ];
    });
  }, []);

  // Remove product from wishlist
  const removeFromWishlist = useCallback((id: string | number) => {
    setWishlistItems((prevItems) =>
      prevItems.filter((item) => item.id !== String(id)),
    );
  }, []);

  // Toggle wishlist status
  const toggleWishlist = useCallback((product: WishlistItem) => {
    setWishlistItems((prevItems) => {
      const exists = prevItems.some((item) => item.id === String(product.id));

      if (exists) {
        return prevItems.filter((item) => item.id !== String(product.id));
      }

      return [
        ...prevItems,
        {
          ...product,
          id: String(product.id),
        },
      ];
    });
  }, []);

  // Clear entire wishlist
  const clearWishlist = useCallback(() => {
    setWishlistItems([]);
  }, []);

  // Context value
  const value = useMemo(
    () => ({
      wishlistItems,
      wishlistCount: wishlistItems.length,
      addToWishlist,
      removeFromWishlist,
      toggleWishlist,
      isWishlisted,
      clearWishlist,
    }),
    [
      wishlistItems,
      addToWishlist,
      removeFromWishlist,
      toggleWishlist,
      isWishlisted,
      clearWishlist,
    ],
  );

  return (
    <WishlistContext.Provider value={value}>
      {children}
    </WishlistContext.Provider>
  );
};
