import { createSlice, createAsyncThunk, createSelector } from '@reduxjs/toolkit';
import { getProducts, getProductById } from '../services/api';

export const PAGE_SIZE = 12;

export const fetchProducts = createAsyncThunk('products/fetchAll', getProducts);
export const fetchProductById = createAsyncThunk('products/fetchOne', getProductById);

const initialState = {
  items: [],
  status: 'idle', // idle | loading | succeeded | failed
  error: null,
  selected: null,
  selectedStatus: 'idle',
  selectedError: null,
  search: '',
  category: 'all',
  sort: 'default',
  page: 1,
};

const productsSlice = createSlice({
  name: 'products',
  initialState,
  reducers: {
    setSearch(state, { payload }) {
      state.search = payload;
      state.page = 1;
    },
    setCategory(state, { payload }) {
      state.category = payload;
      state.page = 1;
    },
    setSort(state, { payload }) {
      state.sort = payload;
      state.page = 1;
    },
    setPage(state, { payload }) {
      state.page = payload;
    },
    clearFilters(state) {
      state.search = '';
      state.category = 'all';
      state.sort = 'default';
      state.page = 1;
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchProducts.pending, (state) => {
        state.status = 'loading';
        state.error = null;
      })
      .addCase(fetchProducts.fulfilled, (state, { payload }) => {
        state.status = 'succeeded';
        state.items = payload;
      })
      .addCase(fetchProducts.rejected, (state, { error }) => {
        state.status = 'failed';
        state.error = error.message;
      })
      .addCase(fetchProductById.pending, (state) => {
        state.selectedStatus = 'loading';
        state.selectedError = null;
        state.selected = null;
      })
      .addCase(fetchProductById.fulfilled, (state, { payload }) => {
        state.selectedStatus = 'succeeded';
        state.selected = payload;
      })
      .addCase(fetchProductById.rejected, (state, { error }) => {
        state.selectedStatus = 'failed';
        state.selectedError = 'We could not find that product.';
      });
  },
});

export const { setSearch, setCategory, setSort, setPage, clearFilters } = productsSlice.actions;
export default productsSlice.reducer;

// Selectors
export const selectProducts = (s) => s.products.items;
export const selectProductsStatus = (s) => s.products.status;
export const selectProductsError = (s) => s.products.error;
export const selectFilters = (s) => ({
  search: s.products.search,
  category: s.products.category,
  sort: s.products.sort,
  page: s.products.page,
});
export const selectSelected = (s) => s.products.selected;
export const selectSelectedStatus = (s) => s.products.selectedStatus;
export const selectSelectedError = (s) => s.products.selectedError;

export const selectCategories = createSelector([selectProducts], (items) =>
  [...new Set(items.map((p) => p.category))].sort()
);

export const selectFeatured = createSelector([selectProducts], (items) =>
  [...items].sort((a, b) => b.rating - a.rating).slice(0, 4)
);

const selectSearch = (s) => s.products.search;
const selectCategory = (s) => s.products.category;
const selectSort = (s) => s.products.sort;
const selectPage = (s) => s.products.page;

export const selectFilteredProducts = createSelector(
  [selectProducts, selectSearch, selectCategory, selectSort],
  (items, search, category, sort) => {
    const q = search.trim().toLowerCase();
    let result = items.filter(
      (p) =>
        (category === 'all' || p.category === category) &&
        (!q || p.title.toLowerCase().includes(q))
    );
    if (sort === 'price-asc') result = [...result].sort((a, b) => a.price - b.price);
    if (sort === 'price-desc') result = [...result].sort((a, b) => b.price - a.price);
    if (sort === 'rating') result = [...result].sort((a, b) => b.rating - a.rating);
    return result;
  }
);

export const selectPagedProducts = createSelector(
  [selectFilteredProducts, selectPage],
  (items, page) => ({
    visible: items.slice((page - 1) * PAGE_SIZE, page * PAGE_SIZE),
    total: items.length,
    totalPages: Math.max(1, Math.ceil(items.length / PAGE_SIZE)),
  })
);
