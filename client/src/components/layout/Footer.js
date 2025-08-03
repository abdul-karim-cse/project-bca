import React from 'react';
import { Container, Row, Col } from 'react-bootstrap';
import { Link } from 'react-router-dom';
import { FaFacebook, FaTwitter, FaInstagram, FaLinkedin, FaYoutube } from 'react-icons/fa';

const Footer = () => {
  return (
    <footer className="footer">
      <Container>
        <Row>
          <Col lg={4} md={6} sm={12} className="mb-4">
            <h5>Smart E-Commerce</h5>
            <p className="text-muted">
              Your one-stop destination for all your shopping needs. We offer a wide range of products
              with competitive prices and excellent customer service.
            </p>
            <div className="social-links">
              <a href="#" className="me-3">
                <FaFacebook size={20} />
              </a>
              <a href="#" className="me-3">
                <FaTwitter size={20} />
              </a>
              <a href="#" className="me-3">
                <FaInstagram size={20} />
              </a>
              <a href="#" className="me-3">
                <FaLinkedin size={20} />
              </a>
              <a href="#">
                <FaYoutube size={20} />
              </a>
            </div>
          </Col>
          
          <Col lg={2} md={6} sm={12} className="mb-4">
            <h5>Quick Links</h5>
            <ul className="list-unstyled">
              <li><Link to="/">Home</Link></li>
              <li><Link to="/products">Products</Link></li>
              <li><Link to="/about">About Us</Link></li>
              <li><Link to="/contact">Contact</Link></li>
              <li><Link to="/blog">Blog</Link></li>
            </ul>
          </Col>
          
          <Col lg={2} md={6} sm={12} className="mb-4">
            <h5>Categories</h5>
            <ul className="list-unstyled">
              <li><Link to="/products?category=Electronics">Electronics</Link></li>
              <li><Link to="/products?category=Clothing">Clothing</Link></li>
              <li><Link to="/products?category=Home%20%26%20Garden">Home & Garden</Link></li>
              <li><Link to="/products?category=Books">Books</Link></li>
              <li><Link to="/products?category=Sports">Sports</Link></li>
            </ul>
          </Col>
          
          <Col lg={2} md={6} sm={12} className="mb-4">
            <h5>Customer Service</h5>
            <ul className="list-unstyled">
              <li><Link to="/help">Help Center</Link></li>
              <li><Link to="/shipping">Shipping Info</Link></li>
              <li><Link to="/returns">Returns</Link></li>
              <li><Link to="/size-guide">Size Guide</Link></li>
              <li><Link to="/track-order">Track Order</Link></li>
            </ul>
          </Col>
          
          <Col lg={2} md={6} sm={12} className="mb-4">
            <h5>Account</h5>
            <ul className="list-unstyled">
              <li><Link to="/login">Login</Link></li>
              <li><Link to="/register">Register</Link></li>
              <li><Link to="/profile">My Profile</Link></li>
              <li><Link to="/orders">My Orders</Link></li>
              <li><Link to="/wishlist">Wishlist</Link></li>
            </ul>
          </Col>
        </Row>
        
        <hr className="my-4" />
        
        <Row className="align-items-center">
          <Col md={6} sm={12} className="mb-3">
            <p className="mb-0 text-muted">
              &copy; {new Date().getFullYear()} Smart E-Commerce. All rights reserved.
            </p>
          </Col>
          <Col md={6} sm={12} className="text-md-end">
            <div className="payment-methods">
              <span className="text-muted me-3">We Accept:</span>
              <i className="fab fa-cc-visa me-2"></i>
              <i className="fab fa-cc-mastercard me-2"></i>
              <i className="fab fa-cc-amex me-2"></i>
              <i className="fab fa-cc-paypal me-2"></i>
              <i className="fab fa-cc-apple-pay"></i>
            </div>
          </Col>
        </Row>
      </Container>
    </footer>
  );
};

export default Footer; 