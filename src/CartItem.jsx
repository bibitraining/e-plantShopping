import React from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { removeItem, updateQuantity } from './CartSlice';

const Navbar = ({ onGoHome, onGoCart, onGoProducts, totalQty }) => (
  <nav className="navbar">
    <span className="navbar-brand" onClick={onGoHome}>🌿 Paradise Nursery</span>
    <ul className="navbar-links">
      <li><button onClick={onGoHome}>Home</button></li>
      <li><button onClick={onGoProducts}>Plants</button></li>
      <li>
        <div className="cart-icon-wrap" onClick={onGoCart}>
          <svg viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
            <path d="M7 18c-1.1 0-2 .9-2 2s.9 2 2 2 2-.9 2-2-.9-2-2-2zm10 0c-1.1 0-2 .9-2 2s.9 2 2 2 2-.9 2-2-.9-2-2-2zM5.45 5H21l-2.18 10H7.36L5.45 5zm-.9-2H2v2h1.73l3.48 16h12.04l.75-3.45H6.1L4.55 3z"/>
          </svg>
          {totalQty > 0 && <span className="cart-count">{totalQty}</span>}
        </div>
      </li>
    </ul>
  </nav>
);

const CartItem = ({ onGoHome, onGoProducts, onContinueShopping, onGoCart }) => {
  const dispatch = useDispatch();
  const cart = useSelector(state => state.cart.items);

  const calculateTotalQuantity = () =>
    cart.reduce((total, item) => total + item.quantity, 0);

  const calculateTotalAmount = () => {
    let total = 0;
    cart.forEach(item => {
      const price = parseFloat(item.cost.substring(1));
      total += price * item.quantity;
    });
    return total.toFixed(2);
  };

  const calculateTotalCost = (item) => {
    const price = parseFloat(item.cost.substring(1));
    return (price * item.quantity).toFixed(2);
  };

  const handleIncrement = (item) => {
    dispatch(updateQuantity({ name: item.name, quantity: item.quantity + 1 }));
  };

  const handleDecrement = (item) => {
    if (item.quantity > 1) {
      dispatch(updateQuantity({ name: item.name, quantity: item.quantity - 1 }));
    } else {
      dispatch(removeItem(item.name));
    }
  };

  const handleRemove = (item) => {
    dispatch(removeItem(item.name));
  };

  const handleContinueShopping = (e) => {
    onContinueShopping(e);
  };

  const handleCheckoutShopping = (e) => {
    alert('Functionality to be added for future reference');
  };

  return (
    <div>
      <Navbar
        onGoHome={onGoHome}
        onGoCart={onGoCart}
        onGoProducts={onGoProducts}
        totalQty={calculateTotalQuantity()}
      />
      <div className="cart-page">
        <h2>🛒 Your Shopping Cart</h2>

        {cart.length === 0 ? (
          <div className="cart-empty">
            <p>Your cart is empty. Add some plants! 🌱</p>
            <button
              className="continue-btn"
              style={{ marginTop: '1.5rem' }}
              onClick={handleContinueShopping}
            >
              Browse Plants
            </button>
          </div>
        ) : (
          <>
            {cart.map((item) => (
              <div key={item.name} className="cart-item">
                <img src={item.image} alt={item.name} />
                <div className="cart-item-info">
                  <div className="cart-item-name">{item.name}</div>
                  <div className="cart-item-unit">Unit Price: {item.cost}</div>
                  <div className="cart-item-subtotal">
                    Subtotal: ${calculateTotalCost(item)}
                  </div>
                </div>
                <div className="quantity-controls">
                  <button className="qty-btn" onClick={() => handleDecrement(item)}>−</button>
                  <span className="qty-value">{item.quantity}</span>
                  <button className="qty-btn" onClick={() => handleIncrement(item)}>+</button>
                </div>
                <button className="delete-btn" onClick={() => handleRemove(item)}>
                  Delete
                </button>
              </div>
            ))}

            <div className="cart-summary">
              <div className="cart-total">
                Total ({calculateTotalQuantity()} items): ${calculateTotalAmount()}
              </div>
              <div className="cart-actions">
                <button className="continue-btn" onClick={handleContinueShopping}>
                  ← Continue Shopping
                </button>
                <button className="checkout-btn" onClick={handleCheckoutShopping}>
                  Checkout
                </button>
              </div>
            </div>
          </>
        )}
      </div>
    </div>
  );
};

export default CartItem;
