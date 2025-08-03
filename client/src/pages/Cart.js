import React from 'react';
import { Container, Row, Col, Card, Button, Form, Badge } from 'react-bootstrap';
import { Link, useNavigate } from 'react-router-dom';
import { FaTrash, FaArrowLeft, FaShoppingCart } from 'react-icons/fa';
import { useCart } from '../context/CartContext';

const Cart = () => {
  const { items, total, itemCount, updateQuantity, removeFromCart, clearCart } = useCart();
  const navigate = useNavigate();

  const handleQuantityChange = (id, newQuantity) => {
    if (newQuantity > 0) {
      updateQuantity(id, newQuantity);
    }
  };

  const handleCheckout = () => {
    navigate('/checkout');
  };

  if (items.length === 0) {
    return (
      <Container className="py-5">
        <div className="text-center">
          <FaShoppingCart size={64} className="text-muted mb-3" />
          <h3>Your cart is empty</h3>
          <p className="text-muted mb-4">Add some products to your cart to get started</p>
          <Button as={Link} to="/products" variant="primary" size="lg">
            Continue Shopping
          </Button>
        </div>
      </Container>
    );
  }

  return (
    <Container className="py-5">
      <div className="d-flex justify-content-between align-items-center mb-4">
        <h2>Shopping Cart</h2>
        <Badge bg="secondary" className="fs-6">
          {itemCount} items
        </Badge>
      </div>

      <Row>
        <Col lg={8}>
          <Card>
            <Card.Header className="d-flex justify-content-between align-items-center">
              <h5 className="mb-0">Cart Items</h5>
              <Button
                variant="outline-danger"
                size="sm"
                onClick={clearCart}
              >
                Clear Cart
              </Button>
            </Card.Header>
            <Card.Body>
              {items.map((item) => {
                const discountedPrice = item.discount 
                  ? item.price * (1 - item.discount / 100) 
                  : item.price;
                const itemTotal = discountedPrice * item.quantity;

                return (
                  <div key={item._id} className="cart-item">
                    <Row className="align-items-center">
                      <Col md={2} sm={3}>
                        <img
                          src={item.image}
                          alt={item.name}
                          className="img-fluid rounded"
                          style={{ width: '80px', height: '80px', objectFit: 'cover' }}
                        />
                      </Col>
                      <Col md={4} sm={6}>
                        <h6 className="mb-1">{item.name}</h6>
                        <p className="text-muted mb-0">
                          {item.discount > 0 && (
                            <span className="text-decoration-line-through me-2">
                              ${item.price.toFixed(2)}
                            </span>
                          )}
                          <span className="text-primary fw-bold">
                            ${discountedPrice.toFixed(2)}
                          </span>
                        </p>
                        {item.discount > 0 && (
                          <Badge bg="danger" className="mt-1">
                            -{item.discount}% OFF
                          </Badge>
                        )}
                      </Col>
                      <Col md={2} sm={3}>
                        <div className="d-flex align-items-center">
                          <Button
                            variant="outline-secondary"
                            size="sm"
                            onClick={() => handleQuantityChange(item._id, item.quantity - 1)}
                            disabled={item.quantity <= 1}
                          >
                            -
                          </Button>
                          <Form.Control
                            type="number"
                            value={item.quantity}
                            onChange={(e) => handleQuantityChange(item._id, parseInt(e.target.value) || 1)}
                            min="1"
                            max={item.stock}
                            className="mx-2 text-center"
                            style={{ width: '60px' }}
                          />
                          <Button
                            variant="outline-secondary"
                            size="sm"
                            onClick={() => handleQuantityChange(item._id, item.quantity + 1)}
                            disabled={item.quantity >= item.stock}
                          >
                            +
                          </Button>
                        </div>
                        <small className="text-muted">
                          {item.stock} available
                        </small>
                      </Col>
                      <Col md={2} sm={6}>
                        <h6 className="text-primary mb-0">
                          ${itemTotal.toFixed(2)}
                        </h6>
                      </Col>
                      <Col md={2} sm={6} className="text-end">
                        <Button
                          variant="outline-danger"
                          size="sm"
                          onClick={() => removeFromCart(item._id)}
                        >
                          <FaTrash />
                        </Button>
                      </Col>
                    </Row>
                  </div>
                );
              })}
            </Card.Body>
          </Card>
        </Col>

        <Col lg={4}>
          <Card className="sticky-top" style={{ top: '100px' }}>
            <Card.Header>
              <h5 className="mb-0">Order Summary</h5>
            </Card.Header>
            <Card.Body>
              <div className="d-flex justify-content-between mb-2">
                <span>Subtotal ({itemCount} items):</span>
                <span>${total.toFixed(2)}</span>
              </div>
              <div className="d-flex justify-content-between mb-2">
                <span>Shipping:</span>
                <span className={total > 50 ? 'text-success' : ''}>
                  {total > 50 ? 'FREE' : '$10.00'}
                </span>
              </div>
              <div className="d-flex justify-content-between mb-2">
                <span>Tax:</span>
                <span>${(total * 0.1).toFixed(2)}</span>
              </div>
              <hr />
              <div className="d-flex justify-content-between mb-3">
                <strong>Total:</strong>
                <strong className="text-primary fs-5">
                  ${(total + (total > 50 ? 0 : 10) + (total * 0.1)).toFixed(2)}
                </strong>
              </div>

              {total < 50 && (
                <div className="alert alert-info mb-3">
                  <small>
                    <i className="fas fa-info-circle me-1"></i>
                    Add ${(50 - total).toFixed(2)} more to get FREE shipping!
                  </small>
                </div>
              )}

              <div className="d-grid gap-2">
                <Button
                  variant="primary"
                  size="lg"
                  onClick={handleCheckout}
                  disabled={items.length === 0}
                >
                  Proceed to Checkout
                </Button>
                <Button
                  variant="outline-secondary"
                  as={Link}
                  to="/products"
                >
                  <FaArrowLeft className="me-2" />
                  Continue Shopping
                </Button>
              </div>
            </Card.Body>
          </Card>
        </Col>
      </Row>
    </Container>
  );
};

export default Cart; 