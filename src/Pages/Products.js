import React, { useState, useEffect } from 'react';
import ProductCard from '../components/ProductCard';

const Products = () => {
  const [products, setProducts] = useState({
    rice: [],
    oils: [],
    dals: []
  });

  useEffect(() => {
    const fetchProducts = async () => {
      try {
        const riceProducts = [
          { id: 1, name: 'Basmati', description: 'Premium Basmati Rice', image: '/images/basmatirice.webp', price: 100 },
          { id: 2, name: 'JSR', description: 'Jsr Rice', image: '/images/jsrrice.webp', price: 90 },
          { id: 3, name: 'HMT', description: 'Hmt Rice', image: '/images/hmtrice.webp', price: 85 },
          { id: 4, name: 'Sona Masoori', description: 'Sona Masoori Rice', image: '/images/sonamasoori.jpg', price: 75 },
          { id: 5, name: 'Brown Rice', description: 'Organic Brown Rice', image: '/images/brown rice.jpg', price: 120 }
        ];

        const oilProducts = [
          { id: 6, name: 'Sunflower Oil', description: 'Pure Sunflower Oil', image: '/images/sunfloweroil.jpeg', price: 150 }
        ];

        const dalProducts = [
          { id: 11, name: 'Toor Dal', description: 'Premium Toor Dal', image: '/images/toordall.jpg', price: 130 }
        ];

        setProducts({
          rice: riceProducts,
          oils: oilProducts,
          dals: dalProducts
        });
      } catch (err) {
        console.error(err);
      }
    };

    fetchProducts();
  }, []);

  return (
    <div className="products-page">
      <section className="section">
        <h2>Rice Varieties</h2>
        <div className="product-grid">
          {products.rice.map(p => <ProductCard key={p.id} product={p} />)}
        </div>
      </section>

      <section className="section">
        <h2>Cooking Oils</h2>
        <div className="product-grid">
          {products.oils.map(p => <ProductCard key={p.id} product={p} />)}
        </div>
      </section>

      <section className="section">
        <h2>Dals & Pulses</h2>
        <div className="product-grid">
          {products.dals.map(p => <ProductCard key={p.id} product={p} />)}
        </div>
      </section>
    </div>
  );
};

export default Products;