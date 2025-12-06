import React from 'react';
import { Heart, ShoppingCart, User, Search } from 'lucide-react';
import './Navbar.css';

const Navbar = ({ cartCount, likedCount }) => {
  return (
    <nav className="navbar">
      <div className="navbar-container">
        <div className="navbar-content">
          <div className="navbar-left">
            <h1 className="navbar-logo">cyber</h1>
            <div className="navbar-menu">
              <a href="#" className="navbar-link active">Home</a>
              <a href="#" className="navbar-link">About</a>
              <a href="#" className="navbar-link">Contact Us</a>
              <a href="#" className="navbar-link">Blog</a>
            </div>
          </div>
          
          <div className="navbar-right">
            <div className="navbar-search">
              <Search className="search-icon" />
              <input 
                type="text" 
                placeholder="Search" 
                className="search-input"
              />
            </div>
            <div className="navbar-icon-wrapper">
              <Heart className="navbar-icon" />
              {likedCount > 0 && (
                <span className="navbar-badge">{likedCount}</span>
              )}
            </div>
            <div className="navbar-icon-wrapper">
              <ShoppingCart className="navbar-icon" />
              {cartCount > 0 && (
                <span className="navbar-badge">{cartCount}</span>
              )}
            </div>
            <User className="navbar-icon" />
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;