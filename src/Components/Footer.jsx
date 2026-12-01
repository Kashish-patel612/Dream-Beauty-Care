
import React from 'react';
import { Link } from 'react-router-dom';

function Footer() {
  return (
    <footer className="footer-section">
      <div className="container py-5">
        <div className="row g-4">
          <div className="col-md-4">
            <h3>DREAM BEAUTY CARE</h3>
            <p>Your beauty, our passion. Feel beautiful, confident and special every day.</p>
          </div>

          <div className="col-md-4">
            <h5>Quick Links</h5>
            <p><Link to="/">Home</Link></p>
            <p><Link to="/about">About Us</Link></p>
            <p><Link to="/services">Services</Link></p>
            <p><Link to="/products">Products</Link></p>
            <p><Link to="/contact">Contact</Link></p>
          </div>

          <div className="col-md-4">
            <h5>Contact Us</h5>
            <p><i className="bi bi-telephone"></i> +91 98765 43210</p>
            <p><i className="bi bi-envelope"></i> dreambeauty@example.com</p>
            <p><i className="bi bi-geo-alt"></i> Ahmedabad, Gujarat</p>
          </div>
        </div>
        <hr />
        <p className="text-center mb-0">
          © 2026 Dream Beauty Care. All Rights Reserved.
        </p>
      </div>
    </footer>
  );
}

export default Footer;
