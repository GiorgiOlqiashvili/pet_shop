import { createSlice, PayloadAction } from '@reduxjs/toolkit';
import { Animal } from '../../types';

export interface CartItem extends Animal {
  quantity: number;
}

const initialState: CartItem[] = JSON.parse(
  localStorage.getItem('cart') || '[]'
);

const cartSlice = createSlice({
  name: 'cart',
  initialState,
  reducers: {
    addToCart(state, action: PayloadAction<Animal>) {
      const item = state.find(i => i.id === action.payload.id);
      if (item) {
        item.quantity += 1;
      } else {
        state.push({ ...action.payload, quantity: 1 });
      }
      localStorage.setItem('cart', JSON.stringify(state));
    },
    clearCart() {
      localStorage.removeItem('cart');
      return [];
    },
  },
});

export const { addToCart, clearCart } = cartSlice.actions;
export default cartSlice.reducer;
