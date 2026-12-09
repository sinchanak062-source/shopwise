import { configureStore } from '@reduxjs/toolkit';
import productsReducer from './productsSlice';
import cartReducer from './cartSlice';
import wishlistReducer from './wishlistSlice';
import themeReducer from './themeSlice';

const STORAGE_KEY = 'shopwise-state';

function loadState() {
  try {
    return JSON.parse(localStorage.getItem(STORAGE_KEY)) || undefined;
  } catch {
    return undefined;
  }
}

const store = configureStore({
  reducer: {
    products: productsReducer,
    cart: cartReducer,
    wishlist: wishlistReducer,
    theme: themeReducer,
  },
  preloadedState: loadState(),
});

// Persist cart, wishlist and theme so they survive a refresh.
store.subscribe(() => {
  const { cart, wishlist, theme } = store.getState();
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify({ cart, wishlist, theme }));
  } catch {
    /* storage unavailable – ignore */
  }
});

export default store;
