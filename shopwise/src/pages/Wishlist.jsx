import { Link } from 'react-router-dom';
import { useSelector } from 'react-redux';
import ProductGrid from '../components/ProductGrid.jsx';
import Loader from '../components/Loader.jsx';
import { selectProducts, selectProductsStatus } from '../store/productsSlice';
import { selectWishlistIds } from '../store/wishlistSlice';

export default function Wishlist() {
  const ids = useSelector(selectWishlistIds);
  const products = useSelector(selectProducts);
  const status = useSelector(selectProductsStatus);
  const saved = products.filter((p) => ids.includes(p.id));

  if (status === 'loading') return <Loader />;

  if (saved.length === 0) {
    return (
      <div className="state">
        <h2>Nothing saved yet</h2>
        <p>Tap the heart on any product to keep it here.</p>
        <Link to="/products" className="btn">Browse products</Link>
      </div>
    );
  }

  return (
    <section className="section">
      <h1>Wishlist</h1>
      <ProductGrid products={saved} />
    </section>
  );
}
