import React from 'react';
import { Container, Row, Col, Card, Button } from 'react-bootstrap';

const Dashboard = () => {
  return (
    <Container className="py-5">
      <Row>
        <Col>
          <h2>Admin Dashboard</h2>
          <p>This page will show admin analytics, sales reports, and quick access to manage products, orders, and users.</p>
        </Col>
      </Row>
    </Container>
  );
};

export default Dashboard; 