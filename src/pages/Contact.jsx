import React from 'react';
import './Contact.css';

const Contact = () => {
  return (
    <div className="contact-page page-padding container">
      <div className="contact-header">
        <h1>Get in Touch</h1>
        <p>We're here to help with any questions about our collection at Fashion Boutique.</p>
      </div>

      <div className="contact-grid">
        <div className="contact-info">
          <div className="info-block">
            <h3>Boutique Location</h3>
            <p>924 Bazaar Street<br />Namakkal, Tamil Nadu</p>
          </div>
          <div className="info-block">
            <h3>Hours</h3>
            <p>Monday - Saturday: 10am - 7pm<br />Sunday: 12pm - 5pm</p>
          </div>
          <div className="info-block">
            <h3>Contact</h3>
            <p>Name: SUBASRI<br />Email: subasridsk@gmail.com</p>
          </div>
        </div>

        <div className="contact-form-container">
          <form className="contact-form" onSubmit={(e) => e.preventDefault()}>
            <div className="form-group">
              <label htmlFor="name">Name</label>
              <input type="text" id="name" defaultValue="SUBASRI" required />
            </div>
            <div className="form-group">
              <label htmlFor="email">Email</label>
              <input type="email" id="email" defaultValue="subasridsk@gmail.com" required />
            </div>
            <div className="form-group">
              <label htmlFor="message">Message</label>
              <textarea id="message" rows="5" required></textarea>
            </div>
            <button type="submit" className="btn-primary">Send Message</button>
          </form>
        </div>
      </div>
    </div>
  );
};

export default Contact;
