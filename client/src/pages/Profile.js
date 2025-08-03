import React from 'react';
import { Container, Row, Col, Card, Button } from 'react-bootstrap';

const Profile = () => {
  return (
    <Container className="py-5">
      <Row>
        <Col>
          <h2>Profile</h2>
          <p>This page will allow users to view and edit their profile information, change password, and manage account settings.</p>
        </Col>
      </Row>
    </Container>
  );
};

export default Profile; 