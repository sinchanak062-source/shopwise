import { useState } from 'react';
import { Link, NavLink, useNavigate } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import { setSearch, clearFilters } from '../store/productsSlice';
import { selectTotalItems } from '../store/cartSlice';
import { selectWishlistIds } from '../store/wishlistSlice';
import { selectTheme, toggleTheme } from '../store/themeSlice';

export default function Navbar() {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const [query, setQuery] = useState('');
  const [open, setOpen] = useState(false);
  const cartCount = useSelector(selectTotalItems);
  const wishCount = useSelector(selectWishlistIds).length;
  const theme = useSelector(selectTheme);

  const handleSearch = (e) => {
    e.preventDefault();
    dispatch(clearFilters());
    dispatch(setSearch(query));
    navigate('/products');
    setOpen(false);
  };

  const close = () => setOpen(false);

  return (
    <header className="navbar">
      <div className="container navbar-inner">
        <Link to="/" className="brand" onClick={close}>
          shopwise
        </Link>

        <button
          className="icon-btn menu-toggle"
          aria-label="Toggle menu"
          aria-expanded={open}
          onClick={() => setOpen((o) => !o)}
        >
          {open ? '✕' : '☰'}
        </button>

        <div className={`nav-panel ${open ? 'open' : ''}`}>
          <nav className="nav-links">
            <NavLink to="/" end onClick={close}>Home</NavLink>
            <NavLink to="/products" onClick={close}>Shop</NavLink>
            <NavLink to="/wishlist" onClick={close}>
              Wishlist{wishCount > 0 && <span className="badge">{wishCount}</span>}
            </NavLink>
            <NavLink to="/cart" onClick={close}>
              Cart{cartCount > 0 && <span className="badge">{cartCount}</span>}
            </NavLink>
          </nav>

          <form className="search" onSubmit={handleSearch} role="search">
            <input
              type="search"
              placeholder="Search products"
              aria-label="Search products"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
            />
            <button type="submit" className="btn btn-small">Search</button>
          </form>

          <div className="nav-actions">
            <button
              className="icon-btn"
              onClick={() => dispatch(toggleTheme())}
              aria-label={`Switch to ${theme === 'dark' ? 'light' : 'dark'} mode`}
            >
              {theme === 'dark' ? '☀' : '☾'}
            </button>
            <Link to="/login" className="btn btn-ghost btn-small" onClick={close}>Log in</Link>
          </div>
        </div>
      </div>
    </header>
  );
}
