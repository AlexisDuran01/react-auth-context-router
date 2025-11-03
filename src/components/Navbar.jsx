import React from 'react';
import Container from 'react-bootstrap/Container';
import Nav from 'react-bootstrap/Nav';
import Navbar from 'react-bootstrap/Navbar';
import NavDropdown from 'react-bootstrap/NavDropdown';
import Button from 'react-bootstrap/Button';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';


export default function NavbarComponent() {
  const { user, isAuthenticated, logout } = useAuth();
  const navigate = useNavigate();

  // Función para manejar el logout
  const handleLogout = () => {
    logout(); // Limpia el estado de autenticación
    navigate('/'); // Redirecciona al home
  };

  return (
    <Navbar collapseOnSelect expand="lg" bg="dark" variant="dark">
      <Container fluid className='mx-4'>
        <Navbar.Brand as={Link} to="/">Mi App</Navbar.Brand>
        <Navbar.Toggle aria-controls="responsive-navbar-nav" />
        <Navbar.Collapse id="responsive-navbar-nav" className="justify-content-between">
          <Nav>
            <Link to="/" className="nav-link">Inicio</Link>
            <Link to="/features" className="nav-link">Características</Link>
            <Link to="/pricing" className="nav-link">Precios</Link>
            <NavDropdown title="Productos" id="collapsible-nav-dropdown">
              <NavDropdown.Item href="#catalog">Ver catálogo</NavDropdown.Item>
              <NavDropdown.Item href="#new">Nuevos productos</NavDropdown.Item>
              <NavDropdown.Item href="#offers">Ofertas</NavDropdown.Item>
              <NavDropdown.Divider />
              <NavDropdown.Item href="#support">Soporte</NavDropdown.Item>
            </NavDropdown>
          </Nav>
          <Nav>
            {/* CONTENIDO CONDICIONAL BASADO EN AUTENTICACIÓN */}
            {isAuthenticated ? (
              //  USUARIO AUTENTICADO: Mostrar info y botón de logout
              <>
                <Nav.Item className="nav-link text-light">
                  {/*  Nombre completo del usuario */}
                  <span className="me-2">
                    { `${user?.name} ${user?.lastName}`}
                  </span>
                  {/*  Rol del usuario en un badge */}
                  <span className="badge bg-primary ms-1">
                    {user?.role}
                  </span>
                </Nav.Item>
                {/* Botón de cerrar sesión */}
                <Button
                  variant="outline-danger"
                  onClick={handleLogout}
                  className="ms-2"
                >
                  Cerrar Sesión
                </Button>
              </>
            ) : (
              //  USUARIO NO AUTENTICADO: Mostrar enlaces de login/register
              <>
                <Link to="/login" className="nav-link">Iniciar sesión</Link>
                <Link to="/register" className="nav-link">Registro</Link>
              </>
            )}
          </Nav>
        </Navbar.Collapse>
      </Container>
    </Navbar>
  );
}
