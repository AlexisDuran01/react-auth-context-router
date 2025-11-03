import React from 'react';
// React Router DOM: Librería para manejar navegación y rutas en React SPA.
import { Routes, Route } from 'react-router-dom';
import Home from '../pages/Home';
import Login from '../pages/Login';
import Register from '../pages/Register';
import NotFound from '../pages/NotFound';

function AppRoutes() {
    return (
        /* Routes: es el componente que se encarga de renderizar el componente correcto según la URL actual
                 
                 Solo un <Route> dentro de <Routes> se mostrará a la vez, basado en la coincidencia de la ruta
                 Solo renderiza un <Route> a la vez (no múltiples coincidencias)
                 Debe estar dentro de un BrowserRouter
                 No puede tener elementos hijos que no sean <Route>.
                 */
                
        <Routes>
             {/* <Route> define una ruta específica en la aplicación de React
          
          Solo puede funcionar dentro de <Routes>
          Se pueden anidar rutas para organizar subpáginas, cuando se anidan se usa la ruta base del padre como prefijo
          Permite rutas anidadas usando <Outlet> (para indicar dónde se debe renderizar la ruta hija) 
          Permite rutas dinámicas (/users/:id) para recibir parámetros de la URL
          No puede tener elementos hijos que no sean <Route>
          No se puede pasar como JSX directamente dentro de <Route>

          <Route path="/ruta" element={<Componente />} />
            path: La URL que debe coincidir
            element: Componente que se renderiza al coincidir
            index: Para definir una ruta por defecto en rutas anidadas

          Ejemplo de anidamiento con <Outlet>:
          <Routes>
            <Route path="/users" element={<UsersLayout />}>
              <Route index element={<UsersList />} />  // /users
              <Route path=":id" element={<UserDetail />} />  // /users/:id (dinámica)
              <Route path="profile" element={<UserProfile />} />  // /users/profile
            </Route>
          </Routes>
          En UsersLayout: <Outlet /> renderiza el componente hijo según la ruta.

          */}

            {/* Route: path="/" renderiza Home. Es la ruta raíz. */}
            <Route path="/" element={<Home />} />
            {/* path="/login" renderiza Login. Para autenticación. */}
            <Route path="/login" element={<Login />} />
            {/* path="/register" renderiza Register. Para registro de usuarios. */}
            <Route path="/register" element={<Register />} />
            {/* path="*" es un comodín que captura todas las rutas no definidas, Para cuando no se encuentra la ruta */}
            <Route path="*" element={<NotFound />} />
        </Routes>
    );
}

export default AppRoutes;