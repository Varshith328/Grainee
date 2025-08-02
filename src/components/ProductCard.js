import React, { useContext } from 'react';
import { CartContext } from '../context/CartContext';
import '../App.css';

const ProductCard = ({ product }) => {
  const { cart, addToCart, increaseQty, decreaseQty, removeFromCart } = useContext(CartContext);
  const cartItem = cart.find(item => item.id === product.id);
  const quantity = cartItem ? cartItem.qty : 0;

  return (
    <div className="product-card">
      <img src={product.image} alt={product.name} className="product-image" />
      <h3>{product.name}</h3>
      <p>{product.description}</p>
      <p className="price">₹{product.price}</p>
      
      {quantity > 0 ? (
        <div className="quantity-control">
          <button 
            className="quantity-btn minus" 
            onClick={() => decreaseQty(product.id)}
          >
            -
          </button>
          <span className="quantity">{quantity}</span>
          <button 
            className="quantity-btn plus" 
            onClick={() => increaseQty(product.id)}
          >
            +
          </button>
          <button 
            className="remove-btn" 
            onClick={() => removeFromCart(product.id)}
          >
            ×
          </button>
        </div>
      ) : (
        <button 
          className="add-to-cart-btn" 
          onClick={() => addToCart(product)}
        >
          Add to Cart
        </button>
      )}
    </div>
  );
};

export default ProductCard;