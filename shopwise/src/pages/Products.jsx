import { useDispatch, useSelector } from 'react-redux';
import ProductGrid from '../components/ProductGrid.jsx';
import Pagination from '../components/Pagination.jsx';
import Loader from '../components/Loader.jsx';
import ErrorMessage from '../components/ErrorMessage.jsx';
import {
  fetchProducts,
  selectCategories,
  selectFilters,
  selectPagedProducts,
  selectProductsStatus,
  selectProductsError,
  setSearch,
  setCategory,
  setSort,
  setPage,
  clearFilters,
} from '../store/productsSlice';

export default function Products() {
  const dispatch = useDispatch();
  const status = useSelector(selectProductsStatus);
  const error = useSelector(selectProductsError);
  const categories = useSelector(selectCategories);
  const { search, category, sort, page } = useSelector(selectFilters);
  const { visible, total, totalPages } = useSelector(selectPagedProducts);

  return (
    <section className="section">
      <h1>Shop</h1>

      <div className="filters">
        <input
          type="search"
          placeholder="Search by name"
          aria-label="Search by name"
          value={search}
          onChange={(e) => dispatch(setSearch(e.target.value))}
        />
        <select
          aria-label="Filter by category"
          value={category}
          onChange={(e) => dispatch(setCategory(e.target.value))}
        >
          <option value="all">All categories</option>
          {categories.map((c) => (
            <option key={c} value={c}>{c.replace(/-/g, ' ')}</option>
          ))}
        </select>
        <select aria-label="Sort products" value={sort} onChange={(e) => dispatch(setSort(e.target.value))}>
          <option value="default">Sort: Featured</option>
          <option value="price-asc">Price: low to high</option>
          <option value="price-desc">Price: high to low</option>
          <option value="rating">Top rated</option>
        </select>
        <button className="btn btn-ghost" onClick={() => dispatch(clearFilters())}>Reset</button>
      </div>

      {status === 'loading' && <Loader label="Loading products…" />}
      {status === 'failed' && <ErrorMessage message={error} onRetry={() => dispatch(fetchProducts())} />}

      {status === 'succeeded' && (
        <>
          <p className="muted">{total} {total === 1 ? 'product' : 'products'}</p>
          {total === 0 ? (
            <div className="state">
              <h3>No matches</h3>
              <p>Try a different search term or reset the filters.</p>
              <button className="btn" onClick={() => dispatch(clearFilters())}>Reset filters</button>
            </div>
          ) : (
            <ProductGrid products={visible} />
          )}
          <Pagination page={page} totalPages={totalPages} onChange={(p) => dispatch(setPage(p))} />
        </>
      )}
    </section>
  );
}
