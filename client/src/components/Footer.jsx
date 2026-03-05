import React from 'react';
import '../styles/Footer.css';

const Footer = () => {
  return (
    <footer className="footer">
      <div className="footer-container">
        
        {/* Brand Section */}
        <div className="footer-brand">
          <h2 className="footer-logo">BEAST<span>FITNESS</span></h2>
          <p>
            Beast Fitness Unisex Gym is your premium fitness destination for 
            transformation, wellness, and long-term results.
          </p>
          <div className="footer-socials">
    
            <a href="#" className="social-icon"><i className="fa-brands fa-facebook-f"></i></a>
            <a href="#" className="social-icon"><i className="fa-brands fa-instagram"></i></a>
            <a href="#" className="social-icon"><i className="fa-brands fa-x-twitter"></i></a>
            <a href="#" className="social-icon"><i className="fa-brands fa-youtube"></i></a>
          </div>
        </div>

        {/* Quick Links */}
        <div className="footer-links">
          <h4>Explore</h4>
          <ul>
            <li><a href="#home">Home</a></li>
            <li><a href="#services">Services</a></li>
            <li><a href="#membership">Plans</a></li>
            <li><a href="#trainers">Trainers</a></li>
          </ul>
        </div>

        {/* Contact Info */}
        <div className="footer-contact">
          <h4>Contact</h4>
          <p><i className="fa-solid fa-location-dot"></i> 123 Fitness </p>
          <p><i className="fa-solid fa-phone"></i> +91 9525410467</p>
          <p><i className="fa-solid fa-envelope"></i> contact@beastfitnessgym.com</p>
        </div>

        {/* Newsletter */}
        <div className="footer-newsletter">
          <h4>Newsletter</h4>
          <div className="newsletter-box">
            <input type="email" placeholder="Your Email" />
            <button><i className="fa-solid fa-paper-plane"></i></button>
          </div>
        </div>

      </div>

      <div className="footer-bottom">
        <p>&copy; 2026 BEAST FITNESS UNISEX GYM. ALL RIGHTS RESERVED.</p>
      </div>
    </footer>
  );
};

export default Footer;