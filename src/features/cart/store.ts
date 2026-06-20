import { create } from 'zustand';
import type { CartItem, Product, Coupon } from '../../types';
import { COUPONS } from '../../constants/mockData';

interface CartState {
  items: CartItem[];
  coupon: Coupon | null;
  couponError: string | null;
  addItem: (product: Product, quantity?: number) => void;
  removeItem: (productId: string) => void;
  updateQuantity: (productId: string, quantity: number) => void;
  clearCart: () => void;
  applyCoupon: (code: string) => boolean;
  removeCoupon: () => void;
  getSubtotal: () => number;
  getDiscountAmount: () => number;
  getTotal: () => number;
  getItemsCount: () => number;
}

export const useCartStore = create<CartState>((set, get) => ({
  items: [],
  coupon: null,
  couponError: null,

  addItem: (product, quantity = 1) => {
    set((state) => {
      const existingIndex = state.items.findIndex((item) => item.product.id === product.id);
      let newItems = [...state.items];
      
      if (existingIndex > -1) {
        newItems[existingIndex] = {
          ...newItems[existingIndex],
          quantity: newItems[existingIndex].quantity + quantity,
        };
      } else {
        newItems.push({ product, quantity });
      }

      return { items: newItems };
    });
  },

  removeItem: (productId) => {
    set((state) => ({
      items: state.items.filter((item) => item.product.id !== productId),
    }));
    // If cart is empty, remove coupon too
    if (get().items.length === 0) {
      get().removeCoupon();
    }
  },

  updateQuantity: (productId, quantity) => {
    if (quantity <= 0) {
      get().removeItem(productId);
      return;
    }
    set((state) => ({
      items: state.items.map((item) =>
        item.product.id === productId ? { ...item, quantity } : item
      ),
    }));
  },

  clearCart: () => {
    set({ items: [], coupon: null, couponError: null });
  },

  applyCoupon: (code) => {
    const uppercaseCode = code.trim().toUpperCase();
    const foundCoupon = COUPONS.find((c) => c.code === uppercaseCode);
    const subtotal = get().getSubtotal();

    if (!foundCoupon) {
      set({ couponError: 'Invalid coupon code.' });
      return false;
    }

    if (foundCoupon.minSpend && subtotal < foundCoupon.minSpend) {
      set({ couponError: `Minimum spend of $${foundCoupon.minSpend.toFixed(2)} required for this coupon.` });
      return false;
    }

    set({ coupon: foundCoupon, couponError: null });
    return true;
  },

  removeCoupon: () => {
    set({ coupon: null, couponError: null });
  },

  getSubtotal: () => {
    return get().items.reduce((sum, item) => sum + item.product.price * item.quantity, 0);
  },

  getDiscountAmount: () => {
    const { coupon } = get();
    if (!coupon) return 0;

    const subtotal = get().getSubtotal();
    if (coupon.discountType === 'percentage') {
      return (subtotal * coupon.value) / 100;
    } else {
      return Math.min(coupon.value, subtotal);
    }
  },

  getTotal: () => {
    const subtotal = get().getSubtotal();
    const discount = get().getDiscountAmount();
    return Math.max(0, subtotal - discount);
  },

  getItemsCount: () => {
    return get().items.reduce((sum, item) => sum + item.quantity, 0);
  },
}));
