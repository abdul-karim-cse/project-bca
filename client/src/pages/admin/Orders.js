import React from 'react';
import { Container, Row, Col, Card, Button } from 'react-bootstrap';

const AdminOrders = () => {
  return (
    <Container className="py-5">
      <Row>
        <Col>
          <h2>Manage Orders</h2>
          <p>This page will allow admins to view all orders, update order status, process refunds, and manage shipping.</p>
        </Col>
      </Row>
    </Container>
  );
};

export default AdminOrders; 