import React from 'react';
import '../App.css';

const Terms = () => {
  return (
    <div className="legal-page">
      <div className="legal-container">
        <h1 className="legal-title">Terms of Service</h1>
        <p className="legal-update">Effective: {new Date().toLocaleDateString()}</p>
        
        <section className="legal-section">
          <h2 className="legal-heading">General Terms</h2>
          <p className="legal-text">
            By accessing RiceMill's website and services, you agree to be bound by these terms.
          </p>
        </section>

        <section className="legal-section">
          <h2 className="legal-heading">Orders and Payments</h2>
          <ul className="legal-list">
            <li>All prices are in INR and inclusive of applicable taxes</li>
            <li>We accept major credit/debit cards and online payments</li>
            <li>Orders are subject to product availability</li>
          </ul>
        </section>

        <section className="legal-section">
          <h2 className="legal-heading">Shipping Policy</h2>
          <p className="legal-text">
            We aim to dispatch all orders within 1-2 business days. Delivery times vary by location.
          </p>
        </section>

        <section className="legal-section">
          <h2 className="legal-heading">Returns and Refunds</h2>
          <p className="legal-text">
            Damaged or incorrect items may be returned within 7 days of delivery for replacement or refund.
          </p>
        </section>
      </div>
    </div>
  );
};

export default Terms;