import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { ShoppingBag, ChevronRight, ChevronLeft } from 'lucide-react';
import Button from './Button';
import { useCart } from '../context/CartContext';
import './ProductCard.css';

const ProductCard = ({ product }) => {
  const { addToCart } = useCart();
  const [currentImageIdx, setCurrentImageIdx] = useState(0);

  const nextImage = (e) => {
    e.preventDefault();
    setCurrentImageIdx((prev) => (prev + 1) % product.images.length);
  };

  const prevImage = (e) => {
    e.preventDefault();
    setCurrentImageIdx((prev) => (prev - 1 + product.images.length) % product.images.length);
  };

  return (
    <div className="product-card">
      <Link to={`/product/${product.id}`} className="product-image-container">
        <img 
          src={product.images[currentImageIdx]} 
          alt={product.name} 
          className="product-image"
          loading="lazy"
        />
        
        {product.images.length > 1 && (
          <div className="carousel-controls">
            <button className="carousel-btn" onClick={prevImage}>
              <ChevronLeft size={16} />
            </button>
            <button className="carousel-btn" onClick={nextImage}>
              <ChevronRight size={16} />
            </button>
          </div>
        )}
        
        <div className="product-badge">
          {product.category === 'Keychains' ? 'Keychain' : 'Plushie'}
        </div>

        <div className="quick-add">
          <Button 
            variant="primary" 
            size="sm" 
            fullWidth 
            onClick={(e) => {
              e.preventDefault();
              addToCart(product);
            }}
          >
            <ShoppingBag size={16} />
            Quick Add
          </Button>
        </div>
      </Link>

      <div className="product-info">
        <Link to={`/product/${product.id}`}>
          <h3 className="product-title">{product.name}</h3>
        </Link>
        <p className="product-price">${product.price.toFixed(2)}</p>
      </div>
    </div>
  );
};

export default ProductCard;
