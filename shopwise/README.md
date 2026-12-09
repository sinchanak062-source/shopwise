# Shopwise – E-commerce Frontend (React + Redux Toolkit)

Week 05 Minor Project: a responsive online store built with **React 18**, **Redux Toolkit**, **React Router v6** and **Vite**. Product data comes from the [DummyJSON API](https://dummyjson.com/docs/products).

## Features

| Area | What's included |
| --- | --- |
| Home | Hero landing section, category chips, top-rated featured products, navigation menu, search bar |
| Product listing | Responsive grid with image, name, price, category and star rating |
| Search & filter | Search by name, filter by category, sort by price / rating, pagination (12 per page) |
| Product details | Image gallery, description, price with discount, stock, quantity picker, Add to Cart |
| Cart | Add, remove, increase / decrease quantity, total items, total price, clear cart |
| State management | Redux Toolkit store with slices, async thunks, actions, reducers, memoised selectors |
| Responsive | Mobile, tablet and desktop layouts, collapsible mobile menu |
| Loading & errors | Spinner, retry button on failed requests, empty states, 404 page |
| Bonus | Wishlist, dark mode, pagination, login/register UI with validation, cart persisted in `localStorage` |

## Getting started

Requires Node.js 18 or newer.

```bash
npm install
npm run dev        # http://localhost:5173
npm run build      # production build in /dist
npm run preview    # preview the production build
```

## Folder structure

```
src/
├── assets/          static assets
├── components/      reusable UI (Navbar, Footer, ProductCard, ProductGrid, Pagination, Loader, ErrorMessage, StarRating)
├── pages/           route screens (Home, Products, ProductDetails, Cart, Wishlist, Auth, NotFound)
├── services/        api.js – all network calls
├── store/           Redux Toolkit store and slices
│   ├── index.js           store setup + localStorage persistence
│   ├── productsSlice.js   products, filters, pagination, thunks, selectors
│   ├── cartSlice.js       cart items, quantity actions, total selectors
│   ├── wishlistSlice.js   wishlist ids
│   └── themeSlice.js      light / dark mode
├── App.jsx          routes and layout
├── main.jsx         entry point (Provider + Router)
└── index.css        design tokens and styles
```

## How state flows

- `fetchProducts` (async thunk) loads the catalogue once on app start; `status` / `error` drive the loading and error UI.
- Search text, category, sort and page live in `productsSlice`. The `selectFilteredProducts` and `selectPagedProducts` selectors derive the visible list.
- `cartSlice` stores line items; `selectTotalItems` and `selectTotalPrice` compute totals.
- `store/index.js` subscribes to the store and saves `cart`, `wishlist` and `theme` to `localStorage`.

## Routes

`/` · `/products` · `/products/:id` · `/cart` · `/wishlist` · `/login` · `/register`

## Notes

This is a demo: checkout and authentication are UI only, and no data is sent anywhere.
