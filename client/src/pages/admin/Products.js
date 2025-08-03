import React from 'react';
import { Container, Row, Col, Card, Button } from 'react-bootstrap';

const AdminProducts = () => {
  return (
    <Container className="py-5">
      <Row>
        <Col>
          <h2>Manage Products</h2>
          <p>This page will allow admins to add, edit, delete products, manage inventory, and upload product images.</p>
        </Col>
      </Row>
    </Container>
  );
};

export default AdminProducts; 