import React from 'react';
import HeroBanner from '../components/HeroBanner';
import ProductCard from '../components/ProductCard';
import { products } from '../data/products';
import { Link } from 'react-router-dom';
import './Home.css';

const Home = () => {
  const newArrivals = products.filter(p => p.newArrival).slice(0, 4);
  const featured = products.filter(p => p.featured).slice(0, 4);

  return (
    <div className="home-page">
      <HeroBanner />
      
      <section className="section-padding container">
        <div className="section-header justify-between items-center flex" style={{ marginBottom: '48px' }}>
          <h2 className="section-title" style={{ marginBottom: 0 }}>New Arrivals</h2>
          <Link to="/shop" className="btn-secondary">View All</Link>
        </div>
        <div className="grid grid-cols-4 gap-8">
          {newArrivals.map(product => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </section>

      <section className="about-preview">
        <div className="container grid grid-cols-2 items-center">
          <div className="about-preview-image">
            <img 
              src="https://images.unsplash.com/photo-1445205170230-053b83016050?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80" 
              alt="Boutique interior" 
            />
          </div>
          <div className="about-preview-content">
            <h2>Crafted with Care</h2>
            <p>
              At Lumière, we believe in the power of understated elegance. Every piece in our collection is thoughtfully curated to bring you the highest quality fabrics and timeless designs.
            </p>
            <Link to="/about" className="btn-primary" style={{ marginTop: '24px' }}>Our Story</Link>
          </div>
        </div>
      </section>

      <section className="section-padding container">
        <div className="section-header text-center">
          <h2 className="section-title">Featured Pieces</h2>
        </div>
        <div className="grid grid-cols-4 gap-8">
          {featured.map(product => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </section>
    </div>
  );
};

export default Home;
