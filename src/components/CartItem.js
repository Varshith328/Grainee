import React from 'react';
import '../App.css';

const CartItem = ({ item, removeFromCart, increaseQty, decreaseQty }) => {
  const subtotal = item.qty * (item.price || 100);
  
  return (
    <div className="cart-item">
      <div className="cart-item-image-container">
        <img 
          src={item.image} 
          alt={item.name} 
          className="cart-item-image"
          onError={(e) => {
            e.target.src = '/images/placeholder-product.png';
            e.target.onerror = null;
          }}
        />
      </div>

      <div className="cart-item-details">
        <div className="cart-item-header">
          <div>
            <h3 className="cart-item-name">{item.name}</h3>
            <p className="cart-item-price">Price: ₹{item.price || 100}</p>
          </div>
          <button 
            onClick={() => removeFromCart(item.id)} 
            className="cart-item-remove"
            aria-label="Remove item"
          >
            ×
          </button>
        </div>

        <div className="cart-item-controls">
          <div className="quantity-control">
            <button 
              onClick={() => decreaseQty(item.id)} 
              className="quantity-btn"
              aria-label="Decrease quantity"
            >
              −
            </button>
            <span className="quantity-value">{item.qty}</span>
            <button 
              onClick={() => increaseQty(item.id)} 
              className="quantity-btn"
              aria-label="Increase quantity"
            >
              +
            </button>
          </div>
          <p className="cart-item-subtotal">
            Subtotal: ₹{subtotal.toFixed(2)}
          </p>
        </div>
      </div>
    </div>
  );
};

export default CartItem;