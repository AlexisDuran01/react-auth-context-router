import React from 'react';
import { Link } from 'react-router-dom';
import Container from 'react-bootstrap/Container';

export default function NotFound() {
  return (
    <Container className="text-center mt-5">
      <h1 className="display-4">404 - Página no encontrada</h1>
      <p className="lead">La página que buscas no existe.</p>
      <Link to="/" className="btn btn-primary">Volver al inicio</Link>
    </Container>
  );
}