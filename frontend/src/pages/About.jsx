import React from 'react';
import productsData from '../data/products.json';
import './About.css';

const About = () => {
  return (
    <div className="about-page animate-fade-in">
      <div className="about-header">
        <div className="container">
          <h1>Our Story</h1>
        </div>
      </div>

      <div className="container padding-y">
        <div className="about-content">
          <div className="about-text">
            <h2>Made With Love</h2>
            <p>
              "The Fluffy Knots is a handmade crochet brand creating adorable, soft, and lovable plushies 
              crafted with care and creativity. Every piece is uniquely handmade with premium yarn and 
              attention to detail."
            </p>
            <p>
              What started as a small hobby of making cute gifts for friends quickly blossomed into a passion 
              for bringing these small fluffy companions to everyone. We believe that a soft, well-made plushie 
              can brighten up anyone's day, bringing a sense of warmth and comfort.
            </p>
            <p>
              Thank you for supporting small business and handmade art. We hope our crochet cuties bring 
              as much joy to your home as they did to us while making them!
            </p>
          </div>

          <div className="about-gallery">
            <div className="collage">
              <img src={productsData[0]?.images[0]} alt="Plushie 1" className="collage-img img-1" />
              <img src={productsData[1]?.images[0]} alt="Plushie 2" className="collage-img img-2" />
              <img src={productsData[2]?.images[0]} alt="Plushie 3" className="collage-img img-3" />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default About;
