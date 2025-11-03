import React, { useState } from 'react';
import { Container, Form, Button, Card, Alert } from 'react-bootstrap';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';

export default function Login() {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  //  useAuth: Hook personalizado que nos da acceso al contexto de autenticación
  // Proporciona: isAuthenticated, user, login(), logout(), loading
  //
  //  ¿POR QUÉ necesito useAuth() si ya envolví con AuthProvider?
  //
  // RESPUESTA: AuthProvider SOLO "entrega" el contexto al árbol de componentes
  // PERO cada componente necesita "leer" ese contexto usando useContext
  //  SIN useAuth(): El contexto existe pero no puedes acceder a él
  //  CON useAuth(): Puedes leer isAuthenticated, user, login(), etc.
  const { login } = useAuth();

  //  useNavigate: Hook de React Router para navegación 
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);

    try {
      //  PASO 1: Llamada a la función login del contexto
      // Esta función maneja la autenticación completa:
      // - Hace fetch a la API
      // - Actualiza el estado global (isAuthenticated, user)
      // - Guarda token en localStorage
      // - Retorna { success: true/false, message?: string }
      const result = await login(username, password);

      //  PASO 2: Manejar respuesta de la API
      if (result.success) {
        //  ÉXITO: Login completado
        // - Contexto ya actualizado por AuthContext.login()
        // - Usuario autenticado globalmente
        // - Token guardado en localStorage
        // - Redirección automática al home
        navigate('/');
      } else {
        //  ERROR: Credenciales inválidas o error de API
        // - Mostrar mensaje específico de error
        // - Mantener usuario en página de login
        setError(result.message || 'Error al iniciar sesión');
      }
    } catch (err) {
      //  ERROR: Problema de conexión o error inesperado
      // - Mostrar mensaje genérico de error de conexión
      setError('Error de conexión. Inténtalo de nuevo.');
    } finally {
      //  SIEMPRE: Desactivar loading state
      setLoading(false);
    }
  };

  return (
    <Container className="mt-5 ">
      <Card className="mx-auto rounded" style={{ maxWidth: '400px' }}>
        <Card.Body className='py-4'>
          <h1 className="text-center mb-4">Iniciar Sesión</h1>

          {/*  Mostrar errores si existen */}
          {error && <Alert variant="danger">{error}</Alert>}

          <Form onSubmit={handleSubmit}>
            <Form.Group className="mb-3" controlId="formUsername">
              <Form.Label>Usuario</Form.Label>
              <Form.Control
                type="text"
                placeholder="Ingresa tu usuario"
                value={username}
                onChange={(e) => setUsername(e.target.value)}
                required
                disabled={loading}
              />
            </Form.Group>

            <Form.Group className="mb-3" controlId="formPassword">
              <Form.Label>Contraseña</Form.Label>
              <Form.Control
                type="password"
                placeholder="Ingresa tu contraseña"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
                disabled={loading}
              />
            </Form.Group>

            <Button
              variant="primary"
              type="submit"
              className="w-100"
              disabled={loading}
            >
              {loading ? 'Iniciando sesión...' : 'Iniciar Sesión'}
            </Button>
          </Form>
          <p className="text-center mt-3">¿Aún no tienes cuenta? <Link to="/register">Regístrate</Link></p>
        </Card.Body>
      </Card>
    </Container>
  );
}