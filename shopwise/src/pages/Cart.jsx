import { Link } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import {
  selectCartItems,
  selectTotalItems,
  selectTotalPrice,
  increaseQuantity,
  decreaseQuantity,
  removeFromCart,
  clearCart,
} from '../store/cartSlice';

export default function Cart() {
  const dispatch = useDispatch();
  const items = useSelector(selectCartItems);
  const totalItems = useSelector(selectTotalItems);
  const totalPrice = useSelector(selectTotalPrice);

  if (items.length === 0) {
    return (
      <div className="state">
        <h2>Your cart is empty</h2>
        <p>Add something you like and it will show up here.</p>
        <Link to="/products" className="btn">Start shopping</Link>
      </div>
    );
  }

  return (
    <section className="section">
      <h1>Your cart</h1>
      <div className="cart-layout">
        <ul className="cart-list">
          {items.map((item) => (
            <li key={item.id} className="cart-item">
              <img src={item.thumbnail} alt={item.title} />
              <div className="cart-info">
                <Link to={`/products/${item.id}`}>{item.title}</Link>
                <span className="muted">${item.price.toFixed(2)} each</span>
                <button className="link-btn" onClick={() => dispatch(removeFromCart(item.id))}>Remove</button>
              </div>
              <div className="qty">
                <button onClick={() => dispatch(decreaseQuantity(item.id))} aria-label="Decrease quantity">−</button>
                <span>{item.quantity}</span>
                <button onClick={() => dispatch(increaseQuantity(item.id))} aria-label="Increase quantity">+</button>
              </div>
              <strong className="line-total">${(item.price * item.quantity).toFixed(2)}</strong>
            </li>
          ))}
        </ul>

        <aside className="summary">
          <h2>Order summary</h2>
          <div className="row"><span>Items</span><span>{totalItems}</span></div>
          <div className="row"><span>Shipping</span><span>Free</span></div>
          <div className="row total"><span>Total</span><span>${totalPrice.toFixed(2)}</span></div>
          <button className="btn block" onClick={() => alert('This is a demo store – no payment is taken.')}>
            Checkout
          </button>
          <button className="btn btn-ghost block" onClick={() => dispatch(clearCart())}>Clear cart</button>
        </aside>
      </div>
    </section>
  );
}
