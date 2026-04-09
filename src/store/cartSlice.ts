import { createSlice } from '@reduxjs/toolkit';
import type { PayloadAction } from '@reduxjs/toolkit';

export interface CartItemData {
  qty: number;
}

export interface CartState {
  items: Record<string, CartItemData>;
}

const initialState: CartState = { items: {} };

const cartSlice = createSlice({
  name: 'cart',
  initialState,
  reducers: {
    addItem(state, action: PayloadAction<{ id: string | number; qty?: number }>) {
      const key = String(action.payload.id);
      const current = state.items[key]?.qty ?? 0;
      state.items[key] = { qty: current + (action.payload.qty ?? 1) };
    },
    updateQuantity(state, action: PayloadAction<{ id: string | number; qty: number }>) {
      const key = String(action.payload.id);
      if (action.payload.qty <= 0) {
        delete state.items[key];
      } else {
        state.items[key] = { qty: action.payload.qty };
      }
    },
    removeItem(state, action: PayloadAction<{ id: string | number }>) {
      delete state.items[String(action.payload.id)];
    },
    clearCart(state) {
      state.items = {};
    },
  },
});

export const { addItem, updateQuantity, removeItem, clearCart } = cartSlice.actions;
export default cartSlice.reducer;
