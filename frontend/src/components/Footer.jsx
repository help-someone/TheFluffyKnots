import React from 'react';
import { Link } from 'react-router-dom';
import { Instagram, Mail, Heart } from 'lucide-react';
import './Footer.css';

const Footer = () => {
  return (
    <footer className="footer">
      <div className="container footer-grid">
        <div className="footer-brand">
          <h3 className="footer-title">The Fluffy Knots</h3>
          <p className="footer-desc">
            Handmade crochet plushies and keychains crafted with love. 
            Every piece is unique, soft, and perfect for gifting.
          </p>
          <div className="social-links">
            <a 
              href="https://www.instagram.com/the.fluffy.knots" 
              target="_blank" 
              rel="noopener noreferrer"
              className="social-icon ripple"
              aria-label="Instagram"
            >
              <Instagram size={20} />
            </a>
            <a 
              href="mailto:contact@thefluffyknots.com" 
              className="social-icon ripple"
              aria-label="Email"
            >
              <Mail size={20} />
            </a>
          </div>
        </div>

        <div className="footer-links-group">
          <h4 className="footer-heading">Quick Links</h4>
          <ul className="footer-links">
            <li><Link to="/">Home</Link></li>
            <li><Link to="/shop">Shop Collection</Link></li>
            <li><Link to="/about">Our Story</Link></li>
            <li><Link to="/contact">Contact Us</Link></li>
          </ul>
        </div>

        <div className="footer-links-group">
          <h4 className="footer-heading">Customer Care</h4>
          <ul className="footer-links">
            <li><Link to="/faq">FAQ</Link></li>
            <li><Link to="/shipping">Shipping Info</Link></li>
            <li><Link to="/returns">Returns & Exchanges</Link></li>
            <li><Link to="/care">Care Instructions</Link></li>
          </ul>
        </div>
      </div>

      <div className="footer-bottom">
        <div className="container footer-bottom-inner">
          <p>&copy; {new Date().getFullYear()} The Fluffy Knots. All rights reserved.</p>
          <p className="made-with">
            Made with <Heart size={14} className="heart-icon" /> by hand.
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
