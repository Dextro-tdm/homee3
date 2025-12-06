import React, { useState } from 'react';
import { Heart, ShoppingCart, User, Search, Plus, Minus, X } from 'lucide-react';
import Navbar from './components/navbar/Navbar';
import './ShoppingCartPage.css';

const initialCartItems = [
  {
    id: 1,
    name: '📱',
    variant: '128GB Deep Purple',
    sku: '#251395269139984',
    price: 1399,
    quantity: 1,
    image: '/img/ip1.png'
  },
  {
    id: 2,
    name: '📱',
    variant: '',
    sku: '#53459358345',
    price: 549,
    quantity: 1,
    image: '/img/ip2.png'
  },
  {
    id: 3,
    name: '📱',
    variant: 'GPS 41mm Starlight Aluminium',
    sku: '#63632324',
    price: 399,
    quantity: 1,
    image: '/img/ip3.png'
  }
];

const CartItem = ({ item, onUpdateQuantity, onRemove }) => {
  return (
    <div className="cart-item">
      <div className="cart-item-image-wrapper">
        <img src={item.image} alt={item.name} className="cart-item-image" />
      </div>
      
      <div className="cart-item-info">
        <h3 className="cart-item-name">{item.name}</h3>
        {item.variant && <p className="cart-item-variant">{item.variant}</p>}
        <p className="cart-item-sku">{item.sku}</p>
      </div>

      <div className="cart-item-quantity">
        <button 
          onClick={() => onUpdateQuantity(item.id, Math.max(1, item.quantity - 1))}
          className="quantity-button">
          <Minus className="quantity-icon" />
        </button>
        <span className="quantity-number">{item.quantity}</span>
        <button 
          onClick={() => onUpdateQuantity(item.id, item.quantity + 1)}
          className="quantity-button">
          <Plus className="quantity-icon" />
        </button>
      </div>

      <div className="cart-item-price">
        ${item.price}
      </div>
    
      <button 
        onClick={() => onRemove(item.id)}
        className="cart-item-remove">
        <X className="remove-icon" />
      </button>
    </div>
  );
};

const OrderSummary = ({ subtotal, tax, shipping, total }) => {
  const [promoCode, setPromoCode] = useState('');
  const [cardNumber, setCardNumber] = useState('');

  return (
    <div className="order-summary">
      <h2 className="order-summary-title">Order Summary</h2>

      <div className="order-summary-section">
        <label className="order-summary-label">
          Discount code / Promo code
        </label>
        <input
          type="text"
          value={promoCode}
          onChange={(e) => setPromoCode(e.target.value)}
          placeholder="Code"
          className="order-summary-input"
        />
      </div>

      <div className="order-summary-section">
        <label className="order-summary-label">
          Your bonus card number
        </label>
        <div className="order-summary-card-input">
          <input
            type="text"
            value={cardNumber}
            onChange={(e) => setCardNumber(e.target.value)}
            placeholder="Enter Card Number"
            className="order-summary-input order-summary-input-flex"/>
          <button className="order-summary-apply-button">
            Apply
          </button>
        </div>
      </div>

      <div className="order-summary-details">
        <div className="order-summary-row">
          <span className="order-summary-label-text">Subtotal</span>
          <span className="order-summary-value">${subtotal}</span>
        </div>
        <div className="order-summary-row">
          <span className="order-summary-label-text">Estimated Tax</span>
          <span className="order-summary-value">${tax}</span>
        </div>
        <div className="order-summary-row">
          <span className="order-summary-label-text">Estimated shipping & Handling</span>
          <span className="order-summary-value">${shipping}</span>
        </div>
      </div>

      <div className="order-summary-total">
        <span className="order-summary-total-label">Total</span>
        <span className="order-summary-total-value">${total}</span>
      </div>

      <button className="order-summary-checkout-button">
        Checkout
      </button>
    </div>
  );
};

const Footer = () => {
  return (
    <footer className="footer">
      <div className="footer-container">
        <div className="footer-grid">
          <div className="footer-column">
            <h3 className="footer-logo">cyber</h3>
            <p className="footer-text">
              We are a residential interior design firm located in Portland. Our boutique-studio offers more than
            </p>
          </div>
          
          <div className="footer-column">
            <h4 className="footer-title">Services</h4>
            <ul className="footer-list">
              <li><a href="#" className="footer-link">Bonus program</a></li>
              <li><a href="#" className="footer-link">Gift cards</a></li>
              <li><a href="#" className="footer-link">Credit and payment</a></li>
              <li><a href="#" className="footer-link">Service contracts</a></li>
              <li><a href="#" className="footer-link">Non-cash account</a></li>
              <li><a href="#" className="footer-link">Payment</a></li>
            </ul>
          </div>
          
          <div className="footer-column">
            <h4 className="footer-title">Assistance to the buyer</h4>
            <ul className="footer-list">
              <li><a href="#" className="footer-link">Find an order</a></li>
              <li><a href="#" className="footer-link">Terms of delivery</a></li>
              <li><a href="#" className="footer-link">Exchange and return of goods</a></li>
              <li><a href="#" className="footer-link">Guarantee</a></li>
              <li><a href="#" className="footer-link">Frequently asked questions</a></li>
              <li><a href="#" className="footer-link">Terms of use of the site</a></li>
            </ul>
          </div>
        </div>
        
        <div className="footer-social">
          <a href="#" className="footer-social-link">
            <svg className="footer-social-icon" fill="currentColor" viewBox="0 0 24 24"><path d="M23 3a10.9 10.9 0 01-3.14 1.53 4.48 4.48 0 00-7.86 3v1A10.66 10.66 0 013 4s-4 9 5 13a11.64 11.64 0 01-7 2c9 5 20 0 20-11.5a4.5 4.5 0 00-.08-.83A7.72 7.72 0 0023 3z"></path></svg>
          </a>
          <a href="#" className="footer-social-link">
            <svg className="footer-social-icon" fill="currentColor" viewBox="0 0 24 24"><path d="M18 2h-3a5 5 0 00-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 011-1h3z"></path></svg>
          </a>
          <a href="#" className="footer-social-link">
            <svg className="footer-social-icon" fill="currentColor" viewBox="0 0 24 24"><path d="M16.98 0a6.9 6.9 0 0 1 5.08 1.98A6.94 6.94 0 0 1 24 7.02v9.96c0 2.08-.68 3.87-1.98 5.13A7.14 7.14 0 0 1 16.94 24H7.06a7.06 7.06 0 0 1-5.03-1.89A6.96 6.96 0 0 1 0 16.94V7.02C0 2.8 2.8 0 7.02 0h9.96zm.05 2.23H7.06c-1.45 0-2.7.43-3.53 1.25a4.82 4.82 0 0 0-1.3 3.54v9.92c0 1.5.43 2.7 1.3 3.58a5 5 0 0 0 3.53 1.25h9.88a5 5 0 0 0 3.53-1.25 4.73 4.73 0 0 0 1.4-3.54V7.02a5 5 0 0 0-1.3-3.49 4.82 4.82 0 0 0-3.54-1.3zM12 5.76c3.39 0 6.2 2.8 6.2 6.2a6.2 6.2 0 0 1-12.4 0 6.2 6.2 0 0 1 6.2-6.2zm0 2.22a3.99 3.99 0 0 0-3.97 3.97A3.99 3.99 0 0 0 12 15.92a3.99 3.99 0 0 0 3.97-3.97A3.99 3.99 0 0 0 12 7.98zm6.44-3.77a1.4 1.4 0 1 1 0 2.8 1.4 1.4 0 0 1 0-2.8z"></path></svg>
          </a>
          <a href="#" className="footer-social-link">
            <svg className="footer-social-icon" fill="currentColor" viewBox="0 0 24 24"><path d="M19.59 6.69a4.83 4.83 0 0 1-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 0 1-5.2 1.74 2.89 2.89 0 0 1 2.31-4.64 2.93 2.93 0 0 1 .88.13V9.4a6.84 6.84 0 0 0-1-.05A6.33 6.33 0 0 0 5 20.1a6.34 6.34 0 0 0 10.86-4.43v-7a8.16 8.16 0 0 0 4.77 1.52v-3.4a4.85 4.85 0 0 1-1-.1z"></path></svg>
          </a>
        </div>
      </div>
    </footer>
  );
};

const ShoppingCartPage = () => {
  const [cartItems, setCartItems] = useState(initialCartItems);
  const [likedCount] = useState(0);

  const handleUpdateQuantity = (id, newQuantity) => {
    setCartItems(prevItems =>
      prevItems.map(item =>
        item.id === id ? { ...item, quantity: newQuantity } : item
      )
    );
  };

  const handleRemoveItem = (id) => {
    setCartItems(prevItems => prevItems.filter(item => item.id !== id));
  };

  const subtotal = cartItems.reduce((sum, item) => sum + (item.price * item.quantity), 0);
  const tax = 50;
  const shipping = 29;
  const total = subtotal + tax + shipping;

  return (
    <div className="shopping-cart-page">
      <Navbar cartCount={cartItems.length} likedCount={likedCount} />

      <div className="cart-container">
        <h1 className="cart-title">Shopping Cart</h1>

        <div className="cart-grid">
          <div className="cart-items-section">
            <div className="cart-items-box">
              {cartItems.length === 0 ? (
                <div className="cart-empty">
                  <ShoppingCart className="cart-empty-icon" />
                  <p className="cart-empty-text">Savatingiz bo'sh</p>
                </div>
              ) : (
                cartItems.map(item => (
                  <CartItem
                    key={item.id}
                    item={item}
                    onUpdateQuantity={handleUpdateQuantity}
                    onRemove={handleRemoveItem}/>
                ))
              )}
            </div>
          </div>

          <div className="order-summary-section">
            <OrderSummary
              subtotal={subtotal}
              tax={tax}
              shipping={shipping}
              total={total}/>
          </div>
        </div>
      </div>

      <Footer />
    </div>
  );
};

export default ShoppingCartPage;