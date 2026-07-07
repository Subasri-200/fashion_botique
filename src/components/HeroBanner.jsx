import React from 'react';
import { Link } from 'react-router-dom';
import './HeroBanner.css';

const HeroBanner = () => {
  return (
    <section className="hero">
      <div className="hero-bg">
        <img 
          src="https://images.unsplash.com/photo-1490481651871-ab68de25d43d?ixlib=rb-4.0.3&auto=format&fit=crop&w=2070&q=80" 
          alt="Fashion collection" 
        />
        <div className="hero-overlay"></div>
      </div>
      <div className="container hero-content">
        <span className="hero-subtitle">New Collection</span>
        <h1 className="hero-title">Elegance Redefined</h1>
        <p className="hero-text">
          Discover our latest arrivals featuring timeless silhouettes and luxurious fabrics designed for the modern muse.
        </p>
        <Link to="/shop" className="btn-primary">Shop Now</Link>
      </div>
    </section>
  );
};

export default HeroBanner;
