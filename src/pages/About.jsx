import React from 'react';
import './About.css';

const About = () => {
  return (
    <div className="about-page">
      <div className="about-hero">
        <div className="about-hero-bg">
          <img 
            src="https://images.unsplash.com/photo-1550614000-4b95d466f20d?ixlib=rb-4.0.3&auto=format&fit=crop&w=2000&q=80" 
            alt="Lumière boutique exterior" 
          />
        </div>
        <div className="about-hero-content">
          <h1>Our Story</h1>
        </div>
      </div>

      <div className="container about-content">
        <div className="about-grid">
          <div className="about-text">
            <h2>The Vision</h2>
            <p>
              Founded in 2026, Lumière was born out of a desire to create a space where modern design meets timeless elegance. We believe that true luxury is not about excess, but about intention, quality, and the perfect cut.
            </p>
            <p>
              Our collections are thoughtfully curated from independent designers and heritage brands around the world, focusing on sustainable practices and ethical production.
            </p>
          </div>
          <div className="about-image">
            <img 
              src="https://images.unsplash.com/photo-1490114538077-0a7f8cb49891?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80" 
              alt="Designer working" 
            />
          </div>
        </div>
      </div>
    </div>
  );
};

export default About;
