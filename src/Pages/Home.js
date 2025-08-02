import React from 'react';
import ProductCard from '../components/ProductCard';

const Home = () => {
  const products = [
    {
      id: 1,
      name: 'Basmati',
      description: 'Basmati Rice',
      image: '/images/basmatirice.webp',
      price: 100
    },
    {
      id: 2,
      name: 'JSR',
      description: 'Jsr Rice',
      image: '/images/jsrrice.webp',
      price: 100
    },
    {
      id: 3,
      name: 'HMT',
      description: 'Hmt Rice',
      image: '/images/hmtrice.webp',
      price: 100
    },
  ];

  return (
    <div className="home-container">
       <div className="banner">
          <img
            src="/images/freegift.jpeg"
            alt="Free Gift Banner"
            className="small-banner-img"
          />
        </div>
      <section className="section">
        <h2>Featured Products</h2>
        <div className="product-grid">
          {products.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </section>
    </div>
  );
};

export default Home;