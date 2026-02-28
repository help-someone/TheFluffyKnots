import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { ShoppingBag, CreditCard, ChevronDown, ChevronUp, Truck, ShieldAlert } from 'lucide-react';
import Button from '../components/Button';
import ProductCard from '../components/ProductCard';
import { useCart } from '../context/CartContext';
import productsData from '../data/products.json';
import './ProductDetails.css';

const AccordionItem = ({ title, children, defaultOpen = false }) => {
  const [isOpen, setIsOpen] = useState(defaultOpen);

  return (
    <div className={`accordion-item ${isOpen ? 'open' : ''}`}>
      <button className="accordion-header" onClick={() => setIsOpen(!isOpen)}>
        <span>{title}</span>
        {isOpen ? <ChevronUp size={20} /> : <ChevronDown size={20} />}
      </button>
      <div className="accordion-content" style={{ maxHeight: isOpen ? '500px' : '0' }}>
        <div className="accordion-inner">
          {children}
        </div>
      </div>
    </div>
  );
};

const ProductDetails = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { addToCart } = useCart();
  const [product, setProduct] = useState(null);
  const [activeImageIdx, setActiveImageIdx] = useState(0);
  const [quantity, setQuantity] = useState(1);
  const [isZooming, setIsZooming] = useState(false);
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 });

  useEffect(() => {
    // Scroll to top on load
    window.scrollTo(0, 0);
    const found = productsData.find(p => p.id === id);
    if (found) {
      setProduct(found);
      setActiveImageIdx(0);
      setQuantity(1);
    } else {
      navigate('/shop');
    }
  }, [id, navigate]);

  if (!product) return null;

  const relatedProducts = productsData
    .filter(p => p.category === product.category && p.id !== product.id)
    .slice(0, 4);

  const handleMouseMove = (e) => {
    const { left, top, width, height } = e.currentTarget.getBoundingClientRect();
    const x = ((e.clientX - left) / width) * 100;
    const y = ((e.clientY - top) / height) * 100;
    setMousePos({ x, y });
  };

  const handleBuyNow = () => {
    addToCart(product, quantity);
    navigate('/checkout');
  };

  return (
    <div className="product-details-page animate-fade-in">
      <div className="container padding-y">
        <div className="product-main-layout">
          
          {/* Left: Gallery */}
          <div className="product-gallery">
            <div 
              className="main-image-container"
              onMouseEnter={() => setIsZooming(true)}
              onMouseLeave={() => setIsZooming(false)}
              onMouseMove={handleMouseMove}
            >
              <img 
                src={product.images[activeImageIdx]} 
                alt={product.name} 
                className={`main-image ${isZooming ? 'zooming' : ''}`}
                style={
                  isZooming 
                    ? { transformOrigin: `${mousePos.x}% ${mousePos.y}%` }
                    : {}
                }
              />
            </div>
            {product.images.length > 1 && (
              <div className="thumbnail-gallery">
                {product.images.map((img, idx) => (
                  <button 
                    key={idx}
                    className={`thumbnail-btn ${idx === activeImageIdx ? 'active' : ''}`}
                    onClick={() => setActiveImageIdx(idx)}
                  >
                    <img src={img} alt={`Thumbnail ${idx}`} />
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* Right: Info */}
          <div className="product-info-panel">
            <h1 className="product-title">{product.name}</h1>
            <p className="product-price">${product.price.toFixed(2)}</p>
            
            <div className="availability">
              <span className={`status-dot ${product.in_stock ? 'in-stock' : 'out-of-stock'}`}></span>
              {product.in_stock ? 'In Stock & Ready to Ship' : 'Out of Stock'}
            </div>

            <p className="product-short-desc">{product.description}</p>

            <div className="add-to-cart-section">
              <div className="quantity-selector">
                <button onClick={() => setQuantity(Math.max(1, quantity - 1))}>-</button>
                <span>{quantity}</span>
                <button onClick={() => setQuantity(quantity + 1)}>+</button>
              </div>
              
              <div className="action-buttons">
                <Button 
                  fullWidth 
                  size="lg" 
                  onClick={() => addToCart(product, quantity)}
                >
                  <ShoppingBag size={20} /> Add to Cart
                </Button>
                <Button 
                  fullWidth 
                  size="lg" 
                  variant="secondary"
                  onClick={handleBuyNow}
                >
                  <CreditCard size={20} /> Buy Now
                </Button>
              </div>
            </div>

            <div className="product-accordions">
              <AccordionItem title="Description & Details" defaultOpen={true}>
                <p>{product.description}</p>
                <ul className="details-list">
                  <li><strong>Material:</strong> {product.material}</li>
                  <li><strong>Size:</strong> {product.size}</li>
                </ul>
              </AccordionItem>
              
              <AccordionItem title="Care Instructions">
                <p>{product.care_instructions}</p>
              </AccordionItem>

              <AccordionItem title="Shipping & Returns">
                <div className="shipping-info">
                  <p><Truck size={16} /> <strong>Estimated Delivery:</strong> 5-7 Business Days (Standard Shipping).</p>
                  <p><strong>Processing Time:</strong> 1-3 Business Days to lovingly package your order.</p>
                  <p><strong>Returns:</strong> Accepting returns within 14 days of delivery. <a href="#">Read full policy</a>.</p>
                </div>
              </AccordionItem>
            </div>

            <div className="handmade-disclaimer">
              <ShieldAlert size={20} className="disclaimer-icon" />
              <p>
                <strong>Handmade Disclaimer:</strong> Because every item is individually crocheted by hand, slight variations in size, shape, or color may occur. This makes your plushie 100% unique!
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Related Products */}
      {relatedProducts.length > 0 && (
        <section className="related-products-section">
          <div className="container">
            <div className="section-header">
              <h2>You Might Also Like</h2>
            </div>
            <div className="product-grid">
              {relatedProducts.map(p => (
                <ProductCard key={p.id} product={p} />
              ))}
            </div>
          </div>
        </section>
      )}
    </div>
  );
};

export default ProductDetails;
