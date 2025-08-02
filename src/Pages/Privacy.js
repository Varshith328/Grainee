import React from 'react';
import '../App.css';

const Privacy = () => {
  return (
    <div className="legal-page">
      <div className="legal-container">
        <h1 className="legal-title">Privacy Policy</h1>
        <p className="legal-update">Last Updated: {new Date().toLocaleDateString()}</p>
        
        <section className="legal-section">
          <h2 className="legal-heading">Information We Collect</h2>
          <p className="legal-text">
            We collect personal information when you register, place an order, or interact with our site.
            This may include name, email, address, phone number, and payment details.
          </p>
        </section>

        <section className="legal-section">
          <h2 className="legal-heading">How We Use Your Information</h2>
          <ul className="legal-list">
            <li>To process your orders</li>
            <li>To improve our services</li>
            <li>To communicate with you</li>
            <li>For security and fraud prevention</li>
          </ul>
        </section>

        <section className="legal-section">
          <h2 className="legal-heading">Data Security</h2>
          <p className="legal-text">
            We implement security measures including encryption and secure servers to protect your information.
          </p>
        </section>

        <section className="legal-section">
          <h2 className="legal-heading">Your Rights</h2>
          <p className="legal-text">
            You may request access to, correction of, or deletion of your personal data by contacting us.
          </p>
        </section>
      </div>
    </div>
  );
};

export default Privacy;