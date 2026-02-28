import React, { useState } from 'react';
import { useCart } from '../context/CartContext';
import { useNavigate, Link } from 'react-router-dom';
import { Lock } from 'lucide-react';
import Button from '../components/Button';
import './Checkout.css';

const Checkout = () => {
  const { cartItems, cartTotal, setIsCartOpen } = useCart();
  const navigate = useNavigate();
  const [isProcessing, setIsProcessing] = useState(false);
  const [paymentOption, setPaymentOption] = useState('online');

  // Redirect to shop if cart is empty
  React.useEffect(() => {
    setIsCartOpen(false);
    if (cartItems.length === 0) {
      navigate('/shop');
    }
  }, [cartItems, navigate, setIsCartOpen]);

  const handleSubmit = (e) => {
    e.preventDefault();
    setIsProcessing(true);
    // Mock processing timeout
    setTimeout(() => {
      setIsProcessing(false);
      // We would clear cart and go to success page here, but this is UI only
      alert("Order placed successfully! This is a UI demo.");
      navigate('/');
    }, 2000);
  };

  if (cartItems.length === 0) return null;

  return (
    <div className="checkout-page animate-fade-in">
      <div className="checkout-header">
        <div className="container">
          <h1>Secure Checkout</h1>
        </div>
      </div>

      <div className="container checkout-container">
        <div className="checkout-main">
          <form id="checkout-form" className="checkout-form" onSubmit={handleSubmit}>
            
            {/* Contact Section */}
            <div className="checkout-section">
              <h2>1. Contact Information</h2>
              <div className="form-group">
                <label>Full Name</label>
                <input type="text" required placeholder="Jane Doe" />
              </div>
              <div className="form-row" style={{marginTop: '15px'}}>
                <div className="form-group">
                  <label>Email Address</label>
                  <input type="email" required placeholder="jane@example.com" />
                </div>
                <div className="form-group">
                  <label>Phone Number</label>
                  <input type="tel" required placeholder="(555) 123-4567" />
                </div>
              </div>
            </div>

            <div className="checkout-section">
              <h2>2. Payment Selection</h2>
              
              <div className="payment-options">
                <label className={`payment-option ${paymentOption === 'online' ? 'selected' : ''}`}>
                  <input 
                    type="radio" 
                    name="payment" 
                    value="online" 
                    checked={paymentOption === 'online'} 
                    onChange={() => setPaymentOption('online')}
                  />
                  <div className="option-info">
                    <span className="option-title">Pay Online Now</span>
                    <span className="option-desc">Secure credit card payment</span>
                  </div>
                </label>
                
                <label className={`payment-option ${paymentOption === 'pickup' ? 'selected' : ''}`}>
                  <input 
                    type="radio" 
                    name="payment" 
                    value="pickup" 
                    checked={paymentOption === 'pickup'} 
                    onChange={() => setPaymentOption('pickup')}
                  />
                  <div className="option-info">
                    <span className="option-title">Pay On Pickup</span>
                    <span className="option-desc">Cash or Venmo when you collect</span>
                  </div>
                </label>
              </div>

              {paymentOption === 'online' && (
                <div className="payment-card" style={{marginTop: '20px'}}>
                  <p className="payment-note"><Lock size={14} /> All transactions are secure and encrypted.</p>
                  <div className="form-group">
                    <label>Card Number</label>
                    <input type="text" required placeholder="0000 0000 0000 0000" maxLength="19" />
                  </div>
                  <div className="form-row" style={{marginTop: '15px'}}>
                    <div className="form-group">
                      <label>Expiration Date (MM/YY)</label>
                      <input type="text" required placeholder="12/26" maxLength="5" />
                    </div>
                    <div className="form-group">
                      <label>Security Code (CVV)</label>
                      <input type="text" required placeholder="123" maxLength="4" />
                    </div>
                  </div>
                  <div className="form-group" style={{marginTop: '15px'}}>
                    <label>Name on Card</label>
                    <input type="text" required placeholder="Jane Doe" />
                  </div>
                </div>
              )}
            </div>

            <div className="pickup-notice-box">
              <h3>🎉 Local Pickup Notice</h3>
              <p>After placing your order, we will contact you via Instagram or phone to arrange a convenient pickup time and location.</p>
            </div>
            
            <div className="checkout-actions-mobile">
               <Button type="submit" form="checkout-form" fullWidth size="lg" disabled={isProcessing}>
                {isProcessing ? 'Processing...' : `Place Order • $${cartTotal.toFixed(2)}`}
              </Button>
            </div>
          </form>
        </div>

        <div className="checkout-sidebar">
          <div className="order-summary-card">
            <div className="local-pickup-banner">
              Currently available for local pickup only 💕
            </div>
            <h2>Order Summary</h2>
            
            <div className="summary-items">
              {cartItems.map(item => (
                <div key={item.id} className="summary-item">
                  <div className="summary-item-img-wrapper">
                    <img src={item.images[0]} alt={item.name} />
                    <span className="summary-qty">{item.quantity}</span>
                  </div>
                  <div className="summary-item-info">
                    <p className="summary-item-title">{item.name}</p>
                    <p className="summary-item-price">${(item.price * item.quantity).toFixed(2)}</p>
                  </div>
                </div>
              ))}
            </div>

            <div className="summary-totals">
              <div className="summary-row">
                <span>Subtotal</span>
                <span>${cartTotal.toFixed(2)}</span>
              </div>
            </div>

            <div className="summary-grand-total">
              <span>Total</span>
              <span className="total-price">${cartTotal.toFixed(2)}</span>
            </div>

            <div className="checkout-actions-desktop">
              <Button type="submit" form="checkout-form" fullWidth size="lg" disabled={isProcessing}>
                {isProcessing ? 'Processing...' : `Place Order • $${cartTotal.toFixed(2)}`}
              </Button>
            </div>
            
            <div className="return-link">
              <Link to="/shop">Return to Shop</Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Checkout;
