import { Link } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import { useNavigate } from 'react-router-dom';
import ProductGrid from '../components/ProductGrid.jsx';
import Loader from '../components/Loader.jsx';
import ErrorMessage from '../components/ErrorMessage.jsx';
import {
  fetchProducts,
  selectFeatured,
  selectCategories,
  selectProductsStatus,
  selectProductsError,
  clearFilters,
  setCategory,
} from '../store/productsSlice';

export default function Home() {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const featured = useSelector(selectFeatured);
  const categories = useSelector(selectCategories);
  const status = useSelector(selectProductsStatus);
  const error = useSelector(selectProductsError);

  const browseCategory = (c) => {
    dispatch(clearFilters());
    dispatch(setCategory(c));
    navigate('/products');
  };

  return (
    <>
      <section className="hero">
        <div>
          <h1>Good things for the way you actually live.</h1>
          <p>
            Skincare, kitchen staples, tech and wardrobe basics from one hundred
            carefully sorted products. Free returns on everything.
          </p>
          <div className="hero-actions">
            <Link to="/products" className="btn">Shop all products</Link>
            <Link to="/wishlist" className="btn btn-ghost">View wishlist</Link>
          </div>
        </div>
        <div className="hero-art" aria-hidden="true">
          {featured.slice(0, 3).map((p, i) => (
            <img key={p.id} src={p.thumbnail} alt="" className={`hero-img hero-img-${i}`} />
          ))}
        </div>
      </section>

      {categories.length > 0 && (
        <section className="section">
          <h2>Browse by category</h2>
          <div className="chips">
            {categories.slice(0, 12).map((c) => (
              <button key={c} className="chip" onClick={() => browseCategory(c)}>
                {c.replace(/-/g, ' ')}
              </button>
            ))}
          </div>
        </section>
      )}

      <section className="section">
        <div className="section-head">
          <h2>Top rated right now</h2>
          <Link to="/products">See everything</Link>
        </div>
        {status === 'loading' && <Loader label="Loading products…" />}
        {status === 'failed' && <ErrorMessage message={error} onRetry={() => dispatch(fetchProducts())} />}
        {status === 'succeeded' && <ProductGrid products={featured} />}
      </section>
    </>
  );
}
