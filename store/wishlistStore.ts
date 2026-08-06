"use client";
import { create } from "zustand";
import { persist } from "zustand/middleware";
import type { ProductCard } from "@/types";

interface WishlistStore {
  items: { productId: string; product: ProductCard; addedAt: Date }[];
  addItem: (product: ProductCard) => void;
  removeItem: (productId: string) => void;
  isWishlisted: (productId: string) => boolean;
  toggleItem: (product: ProductCard) => void;
  clearWishlist: () => void;
}

export const useWishlistStore = create<WishlistStore>()(
  persist(
    (set, get) => ({
      items: [],

      addItem: (product) => {
        if (!get().isWishlisted(product.id)) {
          set((state) => ({
            items: [
              ...state.items,
              { productId: product.id, product, addedAt: new Date() },
            ],
          }));
        }
      },

      removeItem: (productId) => {
        set((state) => ({
          items: state.items.filter((i) => i.productId !== productId),
        }));
      },

      isWishlisted: (productId) =>
        get().items.some((i) => i.productId === productId),

      toggleItem: (product) => {
        if (get().isWishlisted(product.id)) {
          get().removeItem(product.id);
        } else {
          get().addItem(product);
        }
      },

      clearWishlist: () => set({ items: [] }),
    }),
    { name: "luxecart-wishlist" }
  )
);
