"use client";

import { create } from "zustand";
import { persist } from "zustand/middleware";
import type { PerfumeProduct } from "@/types/product";
import { toast } from "sonner";
import {
  getAuthenticatedUserId,
  mergeAndGetCart,
  mergeAndGetWishlist,
  replaceAuthenticatedCart
} from "@/lib/supabase/account-sync";

export type CartItem = { product: PerfumeProduct; variantId: string; quantity: number };

type MizajState = {
  cart: CartItem[];
  wishlist: string[];
  cartOpen: boolean;
  accountSyncing: boolean;
  syncNotice: string;
  addToCart: (product: PerfumeProduct, variantId: string, quantity?: number) => void;
  removeFromCart: (variantId: string) => void;
  setQuantity: (variantId: string, quantity: number) => void;
  clearCart: () => void;
  toggleWishlist: (slug: string) => void;
  setCartOpen: (open: boolean) => void;
  syncAuthenticatedAccount: () => Promise<void>;
  syncAuthenticatedCart: () => Promise<void>;
  syncAuthenticatedWishlist: () => Promise<void>;
};

async function syncCartToUser(get: () => MizajState) {
  const userId = await getAuthenticatedUserId();
  if (!userId) return;
  const state = get();
  await replaceAuthenticatedCart(userId, state.cart.map((item) => ({
    variantId: item.variantId,
    quantity: item.quantity,
    product: item.product
  })));
}

export const useMizajStore = create<MizajState>()(
  persist(
    (set, get) => ({
      cart: [],
      wishlist: [],
      cartOpen: false,
      accountSyncing: false,
      syncNotice: "",
      addToCart: (product, variantId, quantity = 1) =>
        set((state) => {
          const existing = state.cart.find((item) => item.variantId === variantId);
          const cart = existing
            ? state.cart.map((item) => item.variantId === variantId
              ? { ...item, quantity: Math.min(99, item.quantity + quantity) }
              : item)
            : [...state.cart, { product, variantId, quantity: Math.min(99, quantity) }];
          void syncCartToUser(get).catch(() => {
            set({ syncNotice: "Your bag could not be synchronized. Your selection is still saved locally." });
          });
          toast.success(`${product.name} added to your bag`);
          return {
            cart,
            cartOpen: true
          };
        }),
      removeFromCart: (variantId) => {
        const removed = get().cart.find((item) => item.variantId === variantId);
        set((state) => ({ cart: state.cart.filter((item) => item.variantId !== variantId) }));
        void syncCartToUser(get).catch(() => {
          set({ syncNotice: "Your bag could not be synchronized. Your selection is still saved locally." });
        });
        if (removed) toast(`${removed.product.name} removed from your bag`);
      },
      setQuantity: (variantId, quantity) => {
        set((state) => ({
          cart: quantity < 1 ? state.cart.filter((item) => item.variantId !== variantId)
            : state.cart.map((item) => item.variantId === variantId
              ? { ...item, quantity: Math.min(99, quantity) }
              : item)
        }));
        void syncCartToUser(get).catch(() => {
          set({ syncNotice: "Your bag could not be synchronized. Your selection is still saved locally." });
        });
      },
      clearCart: () => {
        set({ cart: [] });
        void syncCartToUser(get).catch(() => {
          set({ syncNotice: "Your bag could not be synchronized. Your local bag was cleared." });
        });
      },
      toggleWishlist: (slug) => {
        const wasSaved = get().wishlist.includes(slug);
        set((state) => ({
          wishlist: state.wishlist.includes(slug)
            ? state.wishlist.filter((item) => item !== slug)
            : [...state.wishlist, slug]
        }));
        void get().syncAuthenticatedWishlist();
        toast(wasSaved ? "Removed from wishlist" : "Saved to wishlist");
      },
      syncAuthenticatedCart: async () => {
        const userId = await getAuthenticatedUserId();
        if (!userId) return;
        const state = get();
        const synchronized = await replaceAuthenticatedCart(userId, state.cart.map((item) => ({
          variantId: item.variantId,
          quantity: item.quantity,
          product: item.product
        })));
        set({
          cart: synchronized.map((item) => ({ product: item.product, variantId: item.variantId, quantity: item.quantity })),
          syncNotice: ""
        });
      },
      syncAuthenticatedWishlist: async () => {
        const userId = await getAuthenticatedUserId();
        if (!userId) return;
        const slugs = get().wishlist;
        const synchronized = await mergeAndGetWishlist(userId, slugs);
        set({ wishlist: synchronized });
      },
      syncAuthenticatedAccount: async () => {
        set({ accountSyncing: true, syncNotice: "" });
        try {
          const userId = await getAuthenticatedUserId();
          if (!userId) return;
          const state = get();
          const guestCart = state.cart.map((item) => ({
            variantId: item.variantId,
            quantity: item.quantity,
            product: item.product
          }));
          const [cart, wishlist] = await Promise.all([
            mergeAndGetCart(userId, guestCart),
            mergeAndGetWishlist(userId, state.wishlist)
          ]);
          set({
            cart: cart.map((item) => ({ product: item.product, variantId: item.variantId, quantity: item.quantity })),
            wishlist,
            syncNotice: ""
          });
        } catch {
          set({ syncNotice: "Account synchronization is temporarily unavailable. Your local selections have been kept." });
        } finally {
          set({ accountSyncing: false });
        }
      },
      setCartOpen: (open) => set({ cartOpen: open })
    }),
    {
      name: "mizaj-store",
      partialize: (state) => ({ cart: state.cart, wishlist: state.wishlist }),
      onRehydrateStorage: () => (state) => {
        if (state?.cartOpen) state.setCartOpen(false);
      }
    }
  )
);
