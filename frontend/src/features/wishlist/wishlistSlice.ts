import { createSlice, PayloadAction } from '@reduxjs/toolkit';
import { Animal } from '../../types';

const initialState: Animal[] = JSON.parse(
  localStorage.getItem('wishlist') || '[]'
);

const wishlistSlice = createSlice({
  name: 'wishlist',
  initialState,
  reducers: {
    toggleWishlist(state, action: PayloadAction<Animal>) {
      const exists = state.find(a => a.id === action.payload.id);
      let newState: Animal[];

      if (exists) {
        newState = state.filter(a => a.id !== action.payload.id);
      } else {
        newState = [...state, action.payload];
      }

      localStorage.setItem('wishlist', JSON.stringify(newState));
      return newState;
    },
  },
});

export const { toggleWishlist } = wishlistSlice.actions;
export default wishlistSlice.reducer;
