import React, { useState } from 'react';
import { Mail, Instagram, MessageCircle, MapPin } from 'lucide-react';
import Button from '../components/Button';
import './Contact.css';

const Contact = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    message: ''
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    setIsSubmitting(true);
    // Mock submission delay
    setTimeout(() => {
      setIsSubmitting(false);
      setIsSubmitted(true);
      setFormData({ name: '', email: '', message: '' });
    }, 1500);
  };

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  return (
    <div className="contact-page animate-fade-in">
      <div className="contact-header">
        <div className="container">
          <h1>Get in Touch</h1>
          <p>We'd love to hear from you! Send us a message or reach out on socials.</p>
        </div>
      </div>

      <div className="container contact-container">
        <div className="contact-info">
          <h2>Contact Information</h2>
          <p className="contact-desc">
            Have a question about a product, custom order, or an existing order? 
            Fill out the form and we'll get back to you within 24-48 hours.
          </p>
          
          <div className="info-items">
            <a href="mailto:hello@thefluffyknots.com" className="info-item hover-scale">
              <Mail className="info-icon" />
              <div>
                <h4>Email Us</h4>
                <p>hello@thefluffyknots.com</p>
              </div>
            </a>
            
            <a href="https://www.instagram.com/the.fluffy.knots" target="_blank" rel="noopener noreferrer" className="info-item hover-scale">
              <Instagram className="info-icon" />
              <div>
                <h4>Instagram</h4>
                <p>@the.fluffy.knots</p>
              </div>
            </a>

            <div className="info-item hover-scale">
              <MapPin className="info-icon" />
              <div>
                <h4>Studio Location</h4>
                <p>Handcrafted in New York, USA</p>
              </div>
            </div>
            
            {/* Optional WhatsApp Button */}
            <a href="https://wa.me/1234567890" target="_blank" rel="noopener noreferrer" className="whatsapp-btn ripple">
              <MessageCircle size={20} />
              Chat on WhatsApp
            </a>
          </div>
        </div>

        <div className="contact-form-wrapper">
          {isSubmitted ? (
            <div className="success-message animate-fade-in">
              <div className="success-icon">✓</div>
              <h3>Message Sent!</h3>
              <p>Thank you for reaching out. We will get back to you soon.</p>
              <Button onClick={() => setIsSubmitted(false)}>Send Another Message</Button>
            </div>
          ) : (
            <form className="contact-form" onSubmit={handleSubmit}>
              <div className="form-group">
                <label htmlFor="name">Full Name</label>
                <input 
                  type="text" 
                  id="name" 
                  name="name" 
                  required 
                  value={formData.name}
                  onChange={handleChange}
                  placeholder="Jane Doe"
                />
              </div>
              
              <div className="form-group">
                <label htmlFor="email">Email Address</label>
                <input 
                  type="email" 
                  id="email" 
                  name="email" 
                  required 
                  value={formData.email}
                  onChange={handleChange}
                  placeholder="jane@example.com"
                />
              </div>
              
              <div className="form-group">
                <label htmlFor="message">Your Message</label>
                <textarea 
                  id="message" 
                  name="message" 
                  rows="5" 
                  required 
                  value={formData.message}
                  onChange={handleChange}
                  placeholder="How can we help you?"
                ></textarea>
              </div>
              
              <Button type="submit" fullWidth disabled={isSubmitting}>
                {isSubmitting ? 'Sending...' : 'Send Message'}
              </Button>
            </form>
          )}
        </div>
      </div>
    </div>
  );
};

export default Contact;
