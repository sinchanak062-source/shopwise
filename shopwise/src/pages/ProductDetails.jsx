import { useEffect, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import Loader from '../components/Loader.jsx';
import ErrorMessage from '../components/ErrorMessage.jsx';
import StarRating from '../components/StarRating.jsx';
import {
  fetchProductById,
  selectSelected,
  selectSelectedStatus,
  selectSelectedError,
} from '../store/productsSlice';
import { addToCart } from '../store/cartSlice';
import { toggleWishlist, selectWishlistIds } from '../store/wishlistSlice';

export default function ProductDetails() {
  const { id } = useParams();
  const dispatch = useDispatch();
  const product = useSelector(selectSelected);
  const status = useSelector(selectSelectedStatus);
  const error = useSelector(selectSelectedError);
  const liked = useSelector(selectWishlistIds).includes(Number(id));
  const [activeImg, setActiveImg] = useState(0);
  const [qty, setQty] = useState(1);
  const [added, setAdded] = useState(false);

  useEffect(() => {
    dispatch(fetchProductById(id));
    setActiveImg(0);
    setQty(1);
    setAdded(false);
  }, [dispatch, id]);

  if (status === 'loading' || status === 'idle') return <Loader label="Loading product…" />;
  if (status === 'failed') {
    return (
      <>
        <ErrorMessage message={error} />
        <p className="center"><Link to="/products">Back to shop</Link></p>
      </>
    );
  }
  if (!product) return null;

  const images = product.images?.length ? product.images : [product.thumbnail];
  const original = product.price / (1 - product.discountPercentage / 100);

  const handleAdd = () => {
    dispatch(addToCart({ product, quantity: qty }));
    setAdded(true);
    setTimeout(() => setAdded(false), 1800);
  };

  return (
    <section className="section">
      <Link to="/products" className="muted">← Back to shop</Link>
      <div className="details">
        <div className="gallery">
          <div className="gallery-main">
            <img src={images[activeImg]} alt={product.title} />
          </div>
          {images.length > 1 && (
            <div className="thumbs">
              {images.map((src, i) => (
                <button
                  key={src}
                  className={i === activeImg ? 'active' : ''}
                  onClick={() => setActiveImg(i)}
                  aria-label={`Show image ${i + 1}`}
                >
                  <img src={src} alt="" />
                </button>
              ))}
            </div>
          )}
        </div>

        <div className="info">
          <span className="category">{product.category.replace(/-/g, ' ')}</span>
          <h1>{product.title}</h1>
          {product.brand && <p className="muted">by {product.brand}</p>}
          <StarRating rating={product.rating} />

          <div className="price-block">
            <strong className="price big">${product.price.toFixed(2)}</strong>
            {product.discountPercentage > 0 && (
              <>
                <s className="muted">${original.toFixed(2)}</s>
                <span className="save">Save {Math.round(product.discountPercentage)}%</span>
              </>
            )}
          </div>

          <p>{product.description}</p>
          <p className={product.stock > 0 ? 'in-stock' : 'out-stock'}>
            {product.stock > 0 ? `In stock (${product.stock} available)` : 'Out of stock'}
          </p>

          <div className="buy-row">
            <div className="qty">
              <button onClick={() => setQty((q) => Math.max(1, q - 1))} aria-label="Decrease quantity">−</button>
              <span>{qty}</span>
              <button onClick={() => setQty((q) => q + 1)} aria-label="Increase quantity">+</button>
            </div>
            <button className="btn grow" onClick={handleAdd} disabled={product.stock === 0}>
              {added ? 'Added to cart' : 'Add to cart'}
            </button>
            <button
              className={`btn btn-ghost ${liked ? 'liked' : ''}`}
              onClick={() => dispatch(toggleWishlist(product.id))}
              aria-pressed={liked}
            >
              {liked ? '♥ Saved' : '♡ Save'}
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
