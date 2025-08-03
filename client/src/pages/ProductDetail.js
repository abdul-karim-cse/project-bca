import React from 'react';
import { Container, Row, Col, Card, Button, Badge } from 'react-bootstrap';
import { useParams } from 'react-router-dom';

const ProductDetail = () => {
  const { id } = useParams();

  return (
    <Container className="py-5">
      <Row>
        <Col>
          <h2>Product Detail</h2>
          <p>Product ID: {id}</p>
          <p>This page will show detailed product information, images, reviews, and add to cart functionality.</p>
        </Col>
      </Row>
    </Container>
  );
};

export default ProductDetail; 