import { Link } from 'react-router-dom';

export default function Footer() {
  return (
    <footer className="footer">
      <div className="container footer-inner">
        <span className="brand">shopwise</span>
        <nav>
          <Link to="/products">Shop</Link>
          <Link to="/wishlist">Wishlist</Link>
          <Link to="/cart">Cart</Link>
        </nav>
        <small>Demo store built with React, Redux Toolkit and DummyJSON.</small>
      </div>
    </footer>
  );
}
