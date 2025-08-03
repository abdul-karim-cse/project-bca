import React from 'react';
import { Container, Row, Col, Card, Button } from 'react-bootstrap';
import { useParams } from 'react-router-dom';

const OrderDetail = () => {
  const { id } = useParams();

  return (
    <Container className="py-5">
      <Row>
        <Col>
          <h2>Order Detail</h2>
          <p>Order ID: {id}</p>
          <p>This page will show detailed order information, items, shipping status, and tracking details.</p>
        </Col>
      </Row>
    </Container>
  );
};

export default OrderDetail; 