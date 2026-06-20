import { create } from 'zustand';

interface UIState {
  isCartOpen: boolean;
  isWishlistOpen: boolean;
  searchQuery: string;
  setCartOpen: (open: boolean) => void;
  setWishlistOpen: (open: boolean) => void;
  setSearchQuery: (query: string) => void;
}

export const useUIStore = create<UIState>((set) => ({
  isCartOpen: false,
  isWishlistOpen: false,
  searchQuery: '',

  setCartOpen: (open) => set({ isCartOpen: open }),
  setWishlistOpen: (open) => set({ isWishlistOpen: open }),
  setSearchQuery: (query) => set({ searchQuery: query }),
}));
