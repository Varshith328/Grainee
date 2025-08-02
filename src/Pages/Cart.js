import React, { useContext, useState } from 'react';
import axios from 'axios';
import CartItem from '../components/CartItem';
import { CartContext } from '../context/CartContext';
import '../App.css';

const Cart = () => {
  const { cart, removeFromCart, clearCart, increaseQty, decreaseQty } = useContext(CartContext);
  const [showSuccessModal, setShowSuccessModal] = useState(false);
  const [isPlacingOrder, setIsPlacingOrder] = useState(false);

  const total = cart.reduce((sum, item) => sum + item.qty * (item.price || 100), 0);

  const placeOrder = async () => {
    try {
      setIsPlacingOrder(true);
      await axios.post('http://localhost:5000/api/orders', { 
        products: cart, 
        total 
      });
      setShowSuccessModal(true);
      clearCart();
    } catch (err) {
      console.error('Order failed:', err);
      alert('Failed to place order. Please try again.');
    } finally {
      setIsPlacingOrder(false);
    }
  };

  const closeModal = () => {
    setShowSuccessModal(false);
  };

  return (
    <div className="cart-page">
      <h2 className="cart-title">Your Cart</h2>
      {cart.length === 0 ? (
        <p className="cart-empty">Your cart is empty.</p>
      ) : (
        <>
          {cart.map(item => (
            <CartItem
              key={item.id}
              item={item}
              removeFromCart={removeFromCart}
              increaseQty={increaseQty}
              decreaseQty={decreaseQty}
            />
          ))}

          <div className="cart-summary">
            <p className="cart-total">Total: ₹{total.toFixed(2)}</p>
            <button
              onClick={placeOrder}
              className="place-order-btn"
              disabled={isPlacingOrder}
            >
              {isPlacingOrder ? 'Placing Order...' : 'Place Order'}
            </button>
          </div>
        </>
      )}

      {/* Success Modal */}
      {showSuccessModal && (
        <div className="modal-overlay">
          <div className="modal-container">
            <div className="modal-content">
              <h3>Order Placed Successfully!</h3>
              <p>Your order has been received and is being processed.</p>
              <button 
                onClick={closeModal}
                className="modal-close-btn"
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default Cart;