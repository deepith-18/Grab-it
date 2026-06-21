import { create } from 'zustand';

export interface CartItem {
  id: string;
  name: string;
  price: number;
  qty: number;
  imageUrl: string;
  weight: string;
}

interface CartState {
  items: CartItem[];
  addItem: (item: Omit<CartItem, 'qty'>) => void;
  removeItem: (id: string) => void;
  clearCart: () => void;
  getTotalAmount: () => number;
  getTotalCount: () => number;
}

export const useCartStore = create<CartState>((set, get) => ({
  items: [],
  addItem: (item) => {
    set((state) => {
      const existing = state.items.find((i) => i.id === item.id);
      if (existing) {
        return {
          items: state.items.map((i) =>
            i.id === item.id ? { ...i, qty: i.qty + 1 } : i
          ),
        };
      }
      return { items: [...state.items, { ...item, qty: 1 }] };
    });
  },
  removeItem: (id) => {
    set((state) => {
      const existing = state.items.find((i) => i.id === id);
      if (existing && existing.qty > 1) {
        return {
          items: state.items.map((i) =>
            i.id === id ? { ...i, qty: i.qty - 1 } : i
          ),
        };
      }
      return { items: state.items.filter((i) => i.id !== id) };
    });
  },
  clearCart: () => set({ items: [] }),
  getTotalAmount: () => {
    return get().items.reduce((total, item) => total + item.price * item.qty, 0);
  },
  getTotalCount: () => {
    return get().items.reduce((count, item) => count + item.qty, 0);
  },
}));
