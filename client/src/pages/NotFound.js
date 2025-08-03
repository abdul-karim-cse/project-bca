import React from 'react';
import { Container, Row, Col, Button } from 'react-bootstrap';
import { Link } from 'react-router-dom';
import { FaExclamationTriangle, FaHome, FaArrowLeft } from 'react-icons/fa';

const NotFound = () => {
  return (
    <Container className="py-5">
      <Row className="justify-content-center">
        <Col md={6} className="text-center">
          <FaExclamationTriangle size={64} className="text-warning mb-4" />
          <h1 className="display-1 fw-bold text-muted">404</h1>
          <h2 className="mb-4">Page Not Found</h2>
          <p className="text-muted mb-4">
            The page you are looking for might have been removed, had its name changed,
            or is temporarily unavailable.
          </p>
          <div className="d-grid gap-2 d-md-flex justify-content-md-center">
            <Button as={Link} to="/" variant="primary" size="lg">
              <FaHome className="me-2" />
              Go Home
            </Button>
            <Button variant="outline-secondary" size="lg" onClick={() => window.history.back()}>
              <FaArrowLeft className="me-2" />
              Go Back
            </Button>
          </div>
        </Col>
      </Row>
    </Container>
  );
};

export default NotFound; 