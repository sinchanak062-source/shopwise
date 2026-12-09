import { createSlice, createSelector } from '@reduxjs/toolkit';

const cartSlice = createSlice({
  name: 'cart',
  initialState: { items: [] },
  reducers: {
    addToCart(state, { payload }) {
      const { product, quantity = 1 } = payload;
      const existing = state.items.find((i) => i.id === product.id);
      if (existing) {
        existing.quantity += quantity;
      } else {
        state.items.push({
          id: product.id,
          title: product.title,
          price: product.price,
          thumbnail: product.thumbnail,
          quantity,
        });
      }
    },
    removeFromCart(state, { payload }) {
      state.items = state.items.filter((i) => i.id !== payload);
    },
    increaseQuantity(state, { payload }) {
      const item = state.items.find((i) => i.id === payload);
      if (item) item.quantity += 1;
    },
    decreaseQuantity(state, { payload }) {
      const item = state.items.find((i) => i.id === payload);
      if (!item) return;
      if (item.quantity > 1) item.quantity -= 1;
      else state.items = state.items.filter((i) => i.id !== payload);
    },
    clearCart(state) {
      state.items = [];
    },
  },
});

export const { addToCart, removeFromCart, increaseQuantity, decreaseQuantity, clearCart } =
  cartSlice.actions;
export default cartSlice.reducer;

export const selectCartItems = (s) => s.cart.items;
export const selectTotalItems = createSelector([selectCartItems], (items) =>
  items.reduce((sum, i) => sum + i.quantity, 0)
);
export const selectTotalPrice = createSelector([selectCartItems], (items) =>
  items.reduce((sum, i) => sum + i.price * i.quantity, 0)
);
