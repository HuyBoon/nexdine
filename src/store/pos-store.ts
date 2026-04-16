import { create } from "zustand";

export interface CartItem {
  id: string; // unique cart item id (e.g., uuid) to handle modifiers
  menuItemId: string;
  name: string;
  price: number;
  quantity: number;
  note?: string;
}

interface PosState {
  cart: CartItem[];
  selectedTable: string | null;
  addToCart: (item: CartItem) => void;
  removeFromCart: (cartItemId: string) => void;
  updateQuantity: (cartItemId: string, quantity: number) => void;
  setTable: (table: string | null) => void;
  clearCart: () => void;
  getCartTotal: () => number;
}

export const usePosStore = create<PosState>((set, get) => ({
  cart: [],
  selectedTable: null,
  addToCart: (item) => set((state) => {
    // If the exact same configuration (ignoring modifiers for now) exists, just increase quantity
    const existing = state.cart.find((c) => c.menuItemId === item.menuItemId && c.note === item.note);
    if (existing) {
      return {
        cart: state.cart.map((c) => c.id === existing.id 
          ? { ...c, quantity: c.quantity + 1 } 
          : c
        )
      };
    }
    return { cart: [...state.cart, item] };
  }),
  removeFromCart: (cartItemId) => set((state) => ({
    cart: state.cart.filter((c) => c.id !== cartItemId)
  })),
  updateQuantity: (cartItemId, quantity) => set((state) => ({
    cart: state.cart.map((c) => c.id === cartItemId ? { ...c, quantity } : c)
  })),
  setTable: (table) => set({ selectedTable: table }),
  clearCart: () => set({ cart: [], selectedTable: null }),
  getCartTotal: () => {
    return get().cart.reduce((total, item) => total + (item.price * item.quantity), 0);
  }
}));
