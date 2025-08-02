import React, { useState } from 'react';
import axios from 'axios';
import '../App.css';

const Contact = () => {
  const [form, setForm] = useState({ name: '', email: '', message: '' });
  const [status, setStatus] = useState({ success: false, error: null });
  const [isSubmitting, setIsSubmitting] = useState(false);

  const submit = async e => {
    e.preventDefault();
    setIsSubmitting(true);
    setStatus({ success: false, error: null });
    
    try {
      await axios.post('http://localhost:5000/api/contact', form);
      setStatus({ success: true, error: null });
      setForm({ name: '', email: '', message: '' });
    } catch (err) {
      let errorMessage = 'Failed to send message. Please try again later.';
      
      if (err.response) {
        // Server responded with error status (4xx, 5xx)
        errorMessage = err.response.data.message || errorMessage;
      } else if (err.request) {
        // Request was made but no response received
        errorMessage = 'Network error. Please check your connection.';
      }
      
      setStatus({ success: false, error: errorMessage });
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="contact-page-container">
      <div className="contact-form-wrapper">
        <h2 className="contact-title">Contact Us</h2>
        
        {/* Success Message */}
        {status.success && (
          <div className="alert-message success">
            <p>Your message has been sent successfully!</p>
          </div>
        )}
        
        {/* Error Message */}
        {status.error && (
          <div className="alert-message error">
            <p>{status.error}</p>
          </div>
        )}

        <form onSubmit={submit} className="contact-form">
          <div className="form-group">
            <input
              type="text"
              className="form-input"
              placeholder="Your Name"
              value={form.name}
              onChange={e => setForm({ ...form, name: e.target.value })}
              required
            />
          </div>
          <div className="form-group">
            <input
              type="email"
              className="form-input"
              placeholder="Your Email"
              value={form.email}
              onChange={e => setForm({ ...form, email: e.target.value })}
              required
            />
          </div>
          <div className="form-group">
            <textarea
              className="form-textarea"
              placeholder="Your Message"
              value={form.message}
              onChange={e => setForm({ ...form, message: e.target.value })}
              rows="5"
              required
            />
          </div>
          <button
            type="submit"
            className="submit-btn"
            disabled={isSubmitting}
          >
            {isSubmitting ? 'Sending...' : 'Send Message'}
          </button>
        </form>
      </div>
    </div>
  );
};

export default Contact;