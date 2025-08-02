import React from 'react';
import '../App.css';

const About = () => {
  return (
    <div className="legal-page">
      <div className="legal-container">
        <h1 className="legal-title">About Graine</h1>
        
        <section className="legal-section">
          <h2 className="legal-heading">Our Story</h2>
          <p className="legal-text">
            Founded in 2010, RiceMill has grown from a small local business to one of India's leading rice distributors. 
            We specialize in providing premium quality rice varieties sourced directly from farmers across the country.
          </p>
        </section>

        <section className="legal-section">
          <h2 className="legal-heading">Our Mission</h2>
          <p className="legal-text">
            To deliver the finest quality rice products while maintaining sustainable farming practices and supporting 
            local agricultural communities.
          </p>
        </section>

        <section className="legal-section">
          <h2 className="legal-heading">Our Products</h2>
          <ul className="legal-list">
            <li>Premium Basmati Rice</li>
            <li>Organic Brown Rice</li>
            <li>Traditional Sona Masoori</li>
            <li>Specialty Rice Varieties</li>
          </ul>
        </section>

        <section className="legal-section">
          <h2 className="legal-heading">Quality Assurance</h2>
          <p className="legal-text">
            All our products undergo rigorous quality checks and are certified by FSSAI and other relevant authorities.
          </p>
        </section>
      </div>
    </div>
  );
};

export default About;