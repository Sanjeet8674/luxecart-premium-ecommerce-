"use client";
import { create } from "zustand";
import type { User } from "@/types";

import { persist } from "zustand/middleware";

interface AuthStore {
  user: User | null;
  isLoading: boolean;
  setUser: (user: User | null) => void;
  setLoading: (loading: boolean) => void;
  logout: () => void;
  isAuthenticated: () => boolean;
  isAdmin: () => boolean;
}

export const useAuthStore = create<AuthStore>()(
  persist(
    (set, get) => ({
      user: null,
      isLoading: true,

      setUser: (user) => set({ user, isLoading: false }),
      setLoading: (isLoading) => set({ isLoading }),
      logout: () => set({ user: null }),
      isAuthenticated: () => !!get().user,
      isAdmin: () => get().user?.role === "ADMIN",
    }),
    {
      name: "auth-storage", // name of the item in the storage (must be unique)
    }
  )
);
