import React, { useState, useEffect } from 'react';
import { Container, Row, Col, Card, Button, Form, Badge, Pagination } from 'react-bootstrap';
import { Link, useSearchParams } from 'react-router-dom';
import { FaStar, FaShoppingCart, FaEye, FaFilter, FaSearch } from 'react-icons/fa';
import axios from 'axios';
import { useCart } from '../context/CartContext';

const Products = () => {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [currentPage, setCurrentPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const [filters, setFilters] = useState({
    keyword: '',
    category: '',
    minPrice: '',
    maxPrice: '',
    rating: '',
    sortBy: 'newest'
  });
  const [searchParams, setSearchParams] = useSearchParams();
  const { addToCart } = useCart();

  const categories = [
    'Electronics',
    'Clothing',
    'Home & Garden',
    'Books',
    'Sports',
    'Beauty',
    'Toys',
    'Automotive',
    'Health',
    'Food & Beverages'
  ];

  useEffect(() => {
    // Get filters from URL params
    const keyword = searchParams.get('keyword') || '';
    const category = searchParams.get('category') || '';
    
    setFilters(prev => ({
      ...prev,
      keyword,
      category
    }));
    
    fetchProducts();
  }, [currentPage, filters]);

  const fetchProducts = async () => {
    try {
      setLoading(true);
      const params = new URLSearchParams({
        page: currentPage,
        ...filters
      });

      const response = await axios.get(`/api/products?${params}`);
      setProducts(response.data.products);
      setTotalPages(Math.ceil(response.data.filteredProductsCount / 8));
    } catch (error) {
      console.error('Error fetching products:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleFilterChange = (name, value) => {
    setFilters(prev => ({
      ...prev,
      [name]: value
    }));
    setCurrentPage(1);
  };

  const handleSearch = (e) => {
    e.preventDefault();
    setCurrentPage(1);
    fetchProducts();
  };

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

  const renderPagination = () => {
    const items = [];
    const maxVisible = 5;
    let startPage = Math.max(1, currentPage - Math.floor(maxVisible / 2));
    let endPage = Math.min(totalPages, startPage + maxVisible - 1);

    if (endPage - startPage + 1 < maxVisible) {
      startPage = Math.max(1, endPage - maxVisible + 1);
    }

    for (let page = startPage; page <= endPage; page++) {
      items.push(
        <Pagination.Item
          key={page}
          active={page === currentPage}
          onClick={() => setCurrentPage(page)}
        >
          {page}
        </Pagination.Item>
      );
    }

    return (
      <Pagination className="justify-content-center">
        <Pagination.First
          disabled={currentPage === 1}
          onClick={() => setCurrentPage(1)}
        />
        <Pagination.Prev
          disabled={currentPage === 1}
          onClick={() => setCurrentPage(currentPage - 1)}
        />
        {items}
        <Pagination.Next
          disabled={currentPage === totalPages}
          onClick={() => setCurrentPage(currentPage + 1)}
        />
        <Pagination.Last
          disabled={currentPage === totalPages}
          onClick={() => setCurrentPage(totalPages)}
        />
      </Pagination>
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
    <Container className="py-5">
      <Row>
        {/* Filters Sidebar */}
        <Col lg={3} md={4} className="mb-4">
          <Card>
            <Card.Header>
              <FaFilter className="me-2" />
              Filters
            </Card.Header>
            <Card.Body>
              <Form onSubmit={handleSearch}>
                <Form.Group className="mb-3">
                  <Form.Label>Search</Form.Label>
                  <div className="input-group">
                    <Form.Control
                      type="text"
                      placeholder="Search products..."
                      value={filters.keyword}
                      onChange={(e) => handleFilterChange('keyword', e.target.value)}
                    />
                    <Button type="submit" variant="outline-secondary">
                      <FaSearch />
                    </Button>
                  </div>
                </Form.Group>

                <Form.Group className="mb-3">
                  <Form.Label>Category</Form.Label>
                  <Form.Select
                    value={filters.category}
                    onChange={(e) => handleFilterChange('category', e.target.value)}
                  >
                    <option value="">All Categories</option>
                    {categories.map(category => (
                      <option key={category} value={category}>
                        {category}
                      </option>
                    ))}
                  </Form.Select>
                </Form.Group>

                <Form.Group className="mb-3">
                  <Form.Label>Price Range</Form.Label>
                  <Row>
                    <Col>
                      <Form.Control
                        type="number"
                        placeholder="Min"
                        value={filters.minPrice}
                        onChange={(e) => handleFilterChange('minPrice', e.target.value)}
                      />
                    </Col>
                    <Col>
                      <Form.Control
                        type="number"
                        placeholder="Max"
                        value={filters.maxPrice}
                        onChange={(e) => handleFilterChange('maxPrice', e.target.value)}
                      />
                    </Col>
                  </Row>
                </Form.Group>

                <Form.Group className="mb-3">
                  <Form.Label>Rating</Form.Label>
                  <Form.Select
                    value={filters.rating}
                    onChange={(e) => handleFilterChange('rating', e.target.value)}
                  >
                    <option value="">All Ratings</option>
                    <option value="4">4+ Stars</option>
                    <option value="3">3+ Stars</option>
                    <option value="2">2+ Stars</option>
                  </Form.Select>
                </Form.Group>

                <Form.Group className="mb-3">
                  <Form.Label>Sort By</Form.Label>
                  <Form.Select
                    value={filters.sortBy}
                    onChange={(e) => handleFilterChange('sortBy', e.target.value)}
                  >
                    <option value="newest">Newest First</option>
                    <option value="price_low">Price: Low to High</option>
                    <option value="price_high">Price: High to Low</option>
                    <option value="rating">Highest Rated</option>
                  </Form.Select>
                </Form.Group>

                <Button
                  type="button"
                  variant="outline-secondary"
                  className="w-100"
                  onClick={() => {
                    setFilters({
                      keyword: '',
                      category: '',
                      minPrice: '',
                      maxPrice: '',
                      rating: '',
                      sortBy: 'newest'
                    });
                    setCurrentPage(1);
                  }}
                >
                  Clear Filters
                </Button>
              </Form>
            </Card.Body>
          </Card>
        </Col>

        {/* Products Grid */}
        <Col lg={9} md={8}>
          <div className="d-flex justify-content-between align-items-center mb-4">
            <h2>Products</h2>
            <Badge bg="secondary" className="fs-6">
              {products.length} products found
            </Badge>
          </div>

          {products.length === 0 ? (
            <div className="text-center py-5">
              <i className="fas fa-search fa-3x text-muted mb-3"></i>
              <h4>No products found</h4>
              <p className="text-muted">Try adjusting your filters or search terms</p>
            </div>
          ) : (
            <>
              <Row>
                {products.map((product) => (
                  <Col key={product._id} lg={4} md={6} sm={6} className="mb-4">
                    <ProductCard product={product} />
                  </Col>
                ))}
              </Row>

              {totalPages > 1 && (
                <div className="mt-4">
                  {renderPagination()}
                </div>
              )}
            </>
          )}
        </Col>
      </Row>
    </Container>
  );
};

export default Products; 