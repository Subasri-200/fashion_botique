import React, { useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { useCart } from '../context/CartContext';
import { products } from '../data/products';
import { ChevronLeft } from 'lucide-react';
import './ProductDetails.css';

const ProductDetails = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { addToCart } = useCart();
  const [quantity, setQuantity] = useState(1);
  const [added, setAdded] = useState(false);

  const product = products.find(p => p.id === parseInt(id));

  if (!product) {
    return (
      <div className="page-padding container text-center">
        <h2>Product not found</h2>
        <button className="btn-primary mt-4" onClick={() => navigate('/shop')}>Back to Shop</button>
      </div>
    );
  }

  const handleAddToCart = () => {
    addToCart(product, quantity);
    setAdded(true);
    setTimeout(() => setAdded(false), 2000);
  };

  return (
    <div className="product-details-page page-padding container">
      <button className="back-btn" onClick={() => navigate(-1)}>
        <ChevronLeft size={20} /> Back
      </button>

      <div className="product-details-grid">
        <div className="product-images">
          <img src={product.image} alt={product.name} />
        </div>
        
        <div className="product-info-detailed">
          <span className="product-category">{product.category}</span>
          <h1 className="product-title">{product.name}</h1>
          <p className="product-price-large">₹{product.price.toLocaleString('en-IN')}</p>
          
          <div className="product-description">
            <p>{product.description}</p>
          </div>

          <div className="product-actions">
            <div className="quantity-selector">
              <button onClick={() => setQuantity(Math.max(1, quantity - 1))}>-</button>
              <span>{quantity}</span>
              <button onClick={() => setQuantity(quantity + 1)}>+</button>
            </div>
            
            <button 
              className={`btn-primary add-to-cart-btn ${added ? 'added' : ''}`} 
              onClick={handleAddToCart}
            >
              {added ? 'Added to Cart' : 'Add to Cart'}
            </button>
          </div>

          <div className="product-features">
            <div className="feature-item">
              <h4>Material & Care</h4>
              <p>Dry clean only. Handle with care to preserve the quality of the fabric.</p>
            </div>
            <div className="feature-item">
              <h4>Shipping & Returns</h4>
              <p>Complimentary express shipping on all orders. Free returns within 14 days.</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProductDetails;
