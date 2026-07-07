import React from 'react';
import { useCart } from '../context/CartContext';
import { Link, useNavigate } from 'react-router-dom';
import { Trash2 } from 'lucide-react';
import './Cart.css';

const Cart = () => {
  const { cartItems, updateQuantity, removeFromCart, cartTotal } = useCart();
  const navigate = useNavigate();

  if (cartItems.length === 0) {
    return (
      <div className="cart-page page-padding container text-center empty-cart">
        <h2>Your cart is empty</h2>
        <p>Looks like you haven't added any items to your cart yet.</p>
        <button className="btn-primary" onClick={() => navigate('/shop')}>
          Continue Shopping
        </button>
      </div>
    );
  }

  return (
    <div className="cart-page page-padding container">
      <h1 className="cart-title">Your Cart</h1>
      
      <div className="cart-grid">
        <div className="cart-items-section">
          <div className="cart-header hidden-mobile">
            <span>Product</span>
            <span>Quantity</span>
            <span>Total</span>
          </div>
          
          <div className="cart-items">
            {cartItems.map((item) => (
              <div key={item.id} className="cart-item">
                <div className="cart-item-product">
                  <Link to={`/product/${item.id}`}>
                    <img src={item.image} alt={item.name} className="cart-item-image" />
                  </Link>
                  <div className="cart-item-info">
                    <h3><Link to={`/product/${item.id}`}>{item.name}</Link></h3>
                    <p className="cart-item-price">₹{item.price.toLocaleString('en-IN')}</p>
                  </div>
                </div>
                
                <div className="cart-item-quantity">
                  <div className="quantity-selector">
                    <button onClick={() => updateQuantity(item.id, item.quantity - 1)}>-</button>
                    <span>{item.quantity}</span>
                    <button onClick={() => updateQuantity(item.id, item.quantity + 1)}>+</button>
                  </div>
                </div>
                
                <div className="cart-item-total">
                  <span>₹{(item.price * item.quantity).toLocaleString('en-IN')}</span>
                  <button className="remove-btn" onClick={() => removeFromCart(item.id)}>
                    <Trash2 size={18} />
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="cart-summary-section">
          <div className="cart-summary">
            <h3>Order Summary</h3>
            <div className="summary-row">
              <span>Subtotal</span>
              <span>₹{cartTotal.toLocaleString('en-IN')}</span>
            </div>
            <div className="summary-row">
              <span>Shipping</span>
              <span>Calculated at checkout</span>
            </div>
            <div className="summary-row total">
              <span>Total</span>
              <span>₹{cartTotal.toLocaleString('en-IN')}</span>
            </div>
            <button className="btn-primary checkout-btn">Proceed to Checkout</button>
            <div className="secure-checkout">
              <p>Secure Checkout</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Cart;
