import React, { useState, useEffect } from 'react';
import { Container, Row, Col, Card, Button, Carousel } from 'react-bootstrap';
import { Link } from 'react-router-dom';
import { FaStar, FaShoppingCart, FaEye } from 'react-icons/fa';
import axios from 'axios';
import { useCart } from '../context/CartContext';

const Home = () => {
  const [featuredProducts, setFeaturedProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const { addToCart } = useCart();

  useEffect(() => {
    fetchFeaturedProducts();
  }, []);

  const fetchFeaturedProducts = async () => {
    try {
      const response = await axios.get('/api/products/featured');
      setFeaturedProducts(response.data.data);
    } catch (error) {
      console.error('Error fetching featured products:', error);
    } finally {
      setLoading(false);
    }
  };

  const categories = [
    {
      name: 'Electronics',
      icon: 'fas fa-laptop',
      color: '#007bff',
      description: 'Latest gadgets and electronics'
    },
    {
      name: 'Clothing',
      icon: 'fas fa-tshirt',
      color: '#28a745',
      description: 'Fashion and apparel'
    },
    {
      name: 'Home & Garden',
      icon: 'fas fa-home',
      color: '#ffc107',
      description: 'Home improvement and decor'
    },
    {
      name: 'Sports',
      icon: 'fas fa-futbol',
      color: '#dc3545',
      description: 'Sports equipment and gear'
    },
    {
      name: 'Books',
      icon: 'fas fa-book',
      color: '#6f42c1',
      description: 'Books and literature'
    },
    {
      name: 'Beauty',
      icon: 'fas fa-spa',
      color: '#e83e8c',
      description: 'Beauty and personal care'
    }
  ];

  const renderStars = (rating) => {
    return [...Array(5)].map((_, index) => (
      <FaStar
        key={index}
        className={index < Math.floor(rating) ? 'text-warning' : 'text-muted'}
        size={14}
      />
    ));
  };

  const ProductCard = ({ product }) => {
    const discountedPrice = product.discount 
      ? product.price * (1 - product.discount / 100) 
      : product.price;

    return (
      <Card className="product-card h-100">
        <div className="position-relative">
          <Card.Img
            variant="top"
            src={product.mainImage?.url || product.images[0]?.url}
            alt={product.name}
            style={{ height: '200px', objectFit: 'cover' }}
          />
          {product.discount > 0 && (
            <div className="discount-badge">
              -{product.discount}%
            </div>
          )}
        </div>
        <Card.Body className="d-flex flex-column">
          <Card.Title className="h6 mb-2">{product.name}</Card.Title>
          <div className="mb-2">
            {renderStars(product.ratings)}
            <small className="text-muted ms-1">({product.numOfReviews})</small>
          </div>
          <div className="mb-3">
            <span className="price">${discountedPrice.toFixed(2)}</span>
            {product.discount > 0 && (
              <span className="original-price ms-2">${product.price.toFixed(2)}</span>
            )}
          </div>
          <div className="mt-auto">
            <div className="d-grid gap-2">
              <Button
                variant="primary"
                size="sm"
                onClick={() => addToCart(product, 1)}
                disabled={product.stock === 0}
              >
                <FaShoppingCart className="me-1" />
                {product.stock === 0 ? 'Out of Stock' : 'Add to Cart'}
              </Button>
              <Button
                variant="outline-secondary"
                size="sm"
                as={Link}
                to={`/product/${product._id}`}
              >
                <FaEye className="me-1" />
                View Details
              </Button>
            </div>
          </div>
        </Card.Body>
      </Card>
    );
  };

  if (loading) {
    return (
      <Container className="py-5">
        <div className="text-center">
          <div className="spinner-border" role="status">
            <span className="visually-hidden">Loading...</span>
          </div>
        </div>
      </Container>
    );
  }

  return (
    <div>
      {/* Hero Section */}
      <Carousel className="mb-5">
        <Carousel.Item>
          <div
            className="d-block w-100"
            style={{
              height: '400px',
              background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center'
            }}
          >
            <div className="text-center text-white">
              <h1 className="display-4 fw-bold">Welcome to Smart E-Commerce</h1>
              <p className="lead">Discover amazing products at unbeatable prices</p>
              <Button as={Link} to="/products" variant="light" size="lg">
                Shop Now
              </Button>
            </div>
          </div>
        </Carousel.Item>
        <Carousel.Item>
          <div
            className="d-block w-100"
            style={{
              height: '400px',
              background: 'linear-gradient(135deg, #f093fb 0%, #f5576c 100%)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center'
            }}
          >
            <div className="text-center text-white">
              <h1 className="display-4 fw-bold">Free Shipping on Orders Over $50</h1>
              <p className="lead">Hurry up! Limited time offer</p>
              <Button as={Link} to="/products" variant="light" size="lg">
                Explore Products
              </Button>
            </div>
          </div>
        </Carousel.Item>
      </Carousel>

      <Container>
        {/* Categories Section */}
        <section className="mb-5">
          <h2 className="text-center mb-4">Shop by Category</h2>
          <Row>
            {categories.map((category) => (
              <Col key={category.name} lg={4} md={6} className="mb-4">
                <Card
                  as={Link}
                  to={`/products?category=${encodeURIComponent(category.name)}`}
                  className="text-decoration-none h-100"
                  style={{ transition: 'transform 0.3s ease' }}
                  onMouseEnter={(e) => e.currentTarget.style.transform = 'translateY(-5px)'}
                  onMouseLeave={(e) => e.currentTarget.style.transform = 'translateY(0)'}
                >
                  <Card.Body className="text-center">
                    <i
                      className={category.icon}
                      style={{ fontSize: '3rem', color: category.color, marginBottom: '1rem' }}
                    ></i>
                    <Card.Title>{category.name}</Card.Title>
                    <Card.Text className="text-muted">{category.description}</Card.Text>
                  </Card.Body>
                </Card>
              </Col>
            ))}
          </Row>
        </section>

        {/* Featured Products Section */}
        <section className="mb-5">
          <div className="d-flex justify-content-between align-items-center mb-4">
            <h2>Featured Products</h2>
            <Button as={Link} to="/products" variant="outline-primary">
              View All Products
            </Button>
          </div>
          <Row>
            {featuredProducts.map((product) => (
              <Col key={product._id} lg={3} md={4} sm={6} className="mb-4">
                <ProductCard product={product} />
              </Col>
            ))}
          </Row>
        </section>

        {/* Features Section */}
        <section className="mb-5">
          <Row className="text-center">
            <Col md={3} sm={6} className="mb-4">
              <div className="p-3">
                <i className="fas fa-shipping-fast fa-3x text-primary mb-3"></i>
                <h5>Fast Shipping</h5>
                <p className="text-muted">Free shipping on orders over $50</p>
              </div>
            </Col>
            <Col md={3} sm={6} className="mb-4">
              <div className="p-3">
                <i className="fas fa-shield-alt fa-3x text-success mb-3"></i>
                <h5>Secure Payment</h5>
                <p className="text-muted">100% secure payment processing</p>
              </div>
            </Col>
            <Col md={3} sm={6} className="mb-4">
              <div className="p-3">
                <i className="fas fa-undo fa-3x text-warning mb-3"></i>
                <h5>Easy Returns</h5>
                <p className="text-muted">30-day return policy</p>
              </div>
            </Col>
            <Col md={3} sm={6} className="mb-4">
              <div className="p-3">
                <i className="fas fa-headset fa-3x text-info mb-3"></i>
                <h5>24/7 Support</h5>
                <p className="text-muted">Round the clock customer support</p>
              </div>
            </Col>
          </Row>
        </section>
      </Container>
    </div>
  );
};

export default Home; 