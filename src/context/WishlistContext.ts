import { createContext } from "react";

export interface WishlistItem {
  id: string;
  title: string;
  price: number;
  thumbnail: string;
  category: string;
  categoryId: string;
}

export interface WishlistContextType {
  wishlistItems: WishlistItem[];
  wishlistCount: number;
  addToWishlist: (product: WishlistItem) => void;
  removeFromWishlist: (id: string | number) => void;
  toggleWishlist: (product: WishlistItem) => void;
  isWishlisted: (id: string | number) => boolean;
  clearWishlist: () => void;
}

export const WishlistContext = createContext<WishlistContextType | undefined>(
  undefined,
);
