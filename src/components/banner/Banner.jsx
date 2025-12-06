import React from 'react';
import './Banner.css';

const Banner = () => {
  return (
    <div className="banner">
      <div className="banner-container">
        <div className="banner-content">
          <h2 className="banner-title">New Collection</h2>
          <p className="banner-text">Discover our latest products</p>
          <button className="banner-button">Shop Now</button>
        </div>
      </div>
    </div>
  );
};

export default Banner;
