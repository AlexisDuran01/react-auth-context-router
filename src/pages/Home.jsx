import React from 'react';
import { Container, Button } from 'react-bootstrap';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';

export default function Home() {
  const { user, isAuthenticated } = useAuth();
  const navigate = useNavigate();

  return (
    <Container className="mt-4">

      {isAuthenticated ? (
        <>
          {user.role === 'Admin' && (
            <div className="mt-4">
              <h2>Panel de Administrador</h2>
              <p>Aquí puedes gestionar usuarios y configuraciones del sistema.</p>
            </div>
          )}

          {user.role === 'User' && (
            <div className="mt-4">
              <h2>Área de Usuario</h2>
              <p>Bienvenido a tu panel personal. Aquí puedes ver tu información y gestionar tus datos.</p>
            </div>
          )}
        </>
      ) : (
        <div>
          <h1>Bienvenido a la página principal</h1>
          <p>Esta es la página de inicio.</p>
          <p>Por favor, inicia sesión para acceder a tu panel personalizado.</p>
          <Button
            variant="primary"
            className=""
            onClick={() => navigate('/login')}
          >
            Ir al Login
          </Button>
        </div>

      )}
    </Container>
  );
}