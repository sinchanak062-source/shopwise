import { Link } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import { addToCart } from '../store/cartSlice';
import { toggleWishlist, selectWishlistIds } from '../store/wishlistSlice';
import StarRating from './StarRating.jsx';

export default function ProductCard({ product }) {
  const dispatch = useDispatch();
  const liked = useSelector(selectWishlistIds).includes(product.id);

  return (
    <article className="card">
      <button
        className={`heart ${liked ? 'on' : ''}`}
        onClick={() => dispatch(toggleWishlist(product.id))}
        aria-label={liked ? 'Remove from wishlist' : 'Add to wishlist'}
        aria-pressed={liked}
      >
        {liked ? '♥' : '♡'}
      </button>
      <Link to={`/products/${product.id}`} className="card-img">
        <img src={product.thumbnail} alt={product.title} loading="lazy" />
      </Link>
      <div className="card-body">
        <span className="category">{product.category.replace(/-/g, ' ')}</span>
        <h3>
          <Link to={`/products/${product.id}`}>{product.title}</Link>
        </h3>
        <StarRating rating={product.rating} />
        <div className="card-foot">
          <strong className="price">${product.price.toFixed(2)}</strong>
          <button className="btn btn-small" onClick={() => dispatch(addToCart({ product }))}>
            Add to cart
          </button>
        </div>
      </div>
    </article>
  );
}
