import React from 'react';
import { Link } from 'react-router-dom';
import { Heart, ShieldCheck, Gift, Star, Instagram } from 'lucide-react';
import Button from '../components/Button';
import ProductCard from '../components/ProductCard';
import productsData from '../data/products.json';
import './Home.css';

const Home = () => {
  // Let's get the first 4 products as featured
  const featuredProducts = productsData.slice(0, 4);

  return (
    <div className="home-page animate-fade-in">
      {/* Hero Section */}
      <section className="hero-section">
        <div className="container hero-container">
          <div className="hero-content">
            <h1 className="hero-title animate-fade-in">
              Handmade Crochet <br/> Cuties, Made <br/> with Love
            </h1>
            <p className="hero-subtitle">
              Discover unique, super soft plushies and keychains crafted with premium yarn.
              Perfect for gifting or treating yourself!
            </p>
            <div className="hero-actions">
              <Link to="/shop">
                <Button size="lg">Shop Now</Button>
              </Link>
            </div>
          </div>
          <div className="hero-image-wrapper">
            <img 
              src={productsData[0]?.images[0]} 
              alt="Handmade Crochet Plushie" 
              className="hero-image"
            />
            <div className="hero-image-decor decor-1"></div>
            <div className="hero-image-decor decor-2"></div>
            <div className="hero-image-decor decor-3"></div>
          </div>
        </div>
      </section>

      {/* Featured Products Section */}
      <section className="featured-section">
        <div className="container">
          <div className="section-header">
            <h2>Our Favorites</h2>
            <p>The fluffiest best-sellers loved by our community.</p>
          </div>
          <div className="product-grid">
            {featuredProducts.map(product => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
          <div className="text-center" style={{ marginTop: '40px' }}>
            <Link to="/shop">
              <Button variant="outline">View All Products</Button>
            </Link>
          </div>
        </div>
      </section>

      {/* Why Choose Us Section */}
      <section className="features-section">
        <div className="container">
          <div className="section-header">
            <h2>Why Choose The Fluffy Knots?</h2>
            <p>Every plushie is made ensuring highest quality and cuteness.</p>
          </div>
          <div className="features-grid">
            <div className="feature-card">
              <div className="feature-icon-wrapper"><Heart size={28} /></div>
              <h3>100% Handmade</h3>
              <p>Crafted individually with love, ensuring no two plushies are exactly the same.</p>
            </div>
            <div className="feature-card">
              <div className="feature-icon-wrapper"><ShieldCheck size={28} /></div>
              <h3>Premium Yarn</h3>
              <p>We use ultra-soft milk cotton yarn that feels like a warm hug.</p>
            </div>
            <div className="feature-card">
              <div className="feature-icon-wrapper"><Gift size={28} /></div>
              <h3>Perfect for Gifts</h3>
              <p>Make someone smile with uniquely adorable and memorable crochet gifts.</p>
            </div>
            <div className="feature-card">
              <div className="feature-icon-wrapper"><Star size={28} /></div>
              <h3>Custom Orders</h3>
              <p>Have an idea? We can craft customized designs just for you!</p>
            </div>
          </div>
        </div>
      </section>

      {/* Instagram Gallery Preview */}
      <section className="instagram-section">
        <div className="container">
          <div className="instagram-header">
            <div className="insta-info">
              <h2>Join Our Fluffy Family</h2>
              <p>Follow us on Instagram for behind-the-scenes and new drops!</p>
            </div>
            <a href="https://www.instagram.com/the.fluffy.knots" target="_blank" rel="noopener noreferrer">
              <Button variant="outline" icon>
                <Instagram size={20} />
                Follow @the.fluffy.knots
              </Button>
            </a>
          </div>
          
          <div className="instagram-grid">
            {/* Displaying some product images as dummy IG posts */}
            {productsData.slice(2, 6).map((item, idx) => (
              <a 
                href="https://www.instagram.com/the.fluffy.knots" 
                target="_blank" 
                rel="noopener noreferrer" 
                className="ig-post"
                key={idx}
              >
                <img src={item.images[0]} alt="Instagram post" />
                <div className="ig-overlay">
                  <Instagram size={32} color="white" />
                </div>
              </a>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;
