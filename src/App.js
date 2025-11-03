import React from 'react';
import './App.css';
// React Router DOM: Librería para manejar navegación y rutas en React SPA.
// Se pone aquí para envolver toda la app, permitiendo navegación en Navbar, etc.
import { BrowserRouter } from 'react-router-dom';
import Navbar from './components/Navbar.jsx';
import Footer from './components/Footer.jsx';
import AppRoutes from './routes/AppRoutes';

function App() {
  return (

     /* BrowserRouter: es el componente que le da a toda la aplicación la capacidad de manejar rutas 
    y navegación sin recargar la página. */

    //Usa la History API del navegador para navegación.  Ejemplo: [entrada1: "/", entrada2: "/login"]
    // Solo uno por app (único en toda la aplicación).
    // Sintaxis: <BrowserRouter>...</BrowserRouter> envolviendo el JSX root.
    // Regla: No anidar múltiples; causa conflictos en historial
    
    <BrowserRouter>{ /* Se pone aquí BrowserRouter para que Navbar y Footer también tengan acceso a las rutas */ }
      <section className="app-layout">
        <Navbar />
          <AppRoutes />
        <Footer />
      </section>
    </BrowserRouter>
  );
}

export default App;
