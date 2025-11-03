// Importamos dos funciones desde React:
// 1. createContext → nos permite crear un "contexto", que es un contenedor para compartir datos
//    entre muchos componentes sin tener que pasar props manualmente de padre a hijo.
// 2. useContext → es un hook que nos permite acceder al valor de un contexto dentro de un componente
// 3. useState → hook para manejar estado local en un componente.
// 4. useEffect → hook para ejecutar efectos secundarios (por ejemplo, cargar datos al iniciar)
import { createContext, useContext, useState, useEffect } from 'react';

// ------------------------------
// 1️ Crear el contexto
// ------------------------------
// Aquí creamos AuthContext, que es básicamente un "contenedor de datos de autenticación".
// Este contenedor podrá guardar información como:
// - si el usuario está logueado o no
// - información del usuario (nombre, email, roles, etc.)
// Es como una **caja global** que todos los componentes envueltos en un 
// Provider (componente que entrega el contexto a sus hijos) pueden leer o modificar.
const AuthContext = createContext();

// ------------------------------
// 2 Crear un hook personalizado useAuth
// ------------------------------
// Un "hook personalizado" es una función que nosotros creamos usando otros hooks de React.
// Sirve para encapsular lógica repetitiva y hacerla más fácil de usar.
// En este caso, useAuth es un **getter** del contexto de autenticación:
//
//  ¿POR QUÉ necesito useAuth() si ya envolví con AuthProvider?
//
// RESPUESTA: AuthProvider y useAuth() son las DOS PARTES del Context API:
//
//  AuthProvider (Proveedor):
//    - Crea el contexto con createContext()
//    - Envuelve componentes con <AuthContext.Provider value={...}>
//    - "Entrega" el contexto al árbol de componentes
//    - SIN AuthProvider → No hay contexto disponible
//
//  useAuth() (Consumidor):
//    - Usa useContext() para "leer" el contexto
//    - Devuelve { isAuthenticated, user, login, logout, loading }
//    - SIN useAuth() → No puedes acceder al contexto

// AuthProvider "transmite", useAuth() "recibe"
// en lugar de escribir `useContext(AuthContext)` cada vez, simplemente llamas `useAuth()`.
// Esto hace el código más limpio y seguro.
export const useAuth = () => {
  // useContext obtiene el valor actual del contexto.
  const context = useContext(AuthContext);

  // Validación: si context es undefined, significa que estamos intentando usar
  // useAuth fuera de un AuthProvider. 
  // Esto previene errores 
  if (!context) {
    throw new Error('useAuth debe usarse dentro de AuthProvider');
  }

  // Retornamos el contexto, actuando como un **getter**.
  // Cualquier componente que llame useAuth() podrá acceder a:
  // - el usuario actual
  // - funciones como login() o logout()
  return context;
};

/// ------------------------------
// 3️⃣ Implementar AuthProvider usando Provider
// ------------------------------
// Un **Provider** es un componente especial que "entrega" el contexto a todos sus hijos.
// Todos los componentes dentro de este Provider pueden acceder a los datos y funciones
// que se definan en value.
// AuthProvider es un Provider especializado en autenticación

// Exportamos AuthProvider como un componente funcional
// Recibe "children", que son todos los componentes que se van a renderizar dentro del Provider
export const AuthProvider = ({ children }) => {

  // Estado local con useState
  
  // isAuthenticated → booleano que indica si el usuario está logueado
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  // user → objeto con información del usuario (nombre, email, etc.)
  const [user, setUser] = useState(null);
  // loading → indica si todavía estamos verificando si el usuario está logueado
  const [loading, setLoading] = useState(true);

  // ------------------------------
  // useEffect para verificar token al cargar la app
  // ------------------------------
  useEffect(() => {
    // Intentamos leer un token guardado en localStorage
    const token = localStorage.getItem('token');
    const savedUserData = localStorage.getItem('userData');

    // Si existe token Y datos del usuario, consideramos que el usuario está autenticado
    if (token && savedUserData) {
      try {
        const userData = JSON.parse(savedUserData);
        setIsAuthenticated(true);
        setUser(userData); //  Usamos datos reales guardados
      } catch (error) {
        // Si hay error al parsear, limpiamos todo (token inválido)
        console.warn('Error parsing saved user data, clearing auth:', error);
        localStorage.removeItem('token');
        localStorage.removeItem('userData');
        setIsAuthenticated(false);
        setUser(null);
      }
    } else {
      //  No hay token O no hay datos del usuario → NO autenticado
      setIsAuthenticated(false);
      setUser(null);

      // Limpiamos todo si no tenemos ambos
      localStorage.removeItem('token');
      localStorage.removeItem('userData');
    }

    // Aqui se podria validar el token con la API para mayor seguridad

    // Marcamos que terminó la verificación
    setLoading(false);

  }, []); // [] → se ejecuta solo al montar el componente

  // ------------------------------
  // Función de login 
  // ------------------------------
  const login = async (username, password) => {
    try {
      //  Petición a la API usando fetch
      // Usamos la variable de entorno REACT_APP_API_URL
      const response = await fetch(`${process.env.REACT_APP_API_URL}/login`, {
        method: 'POST', // Método HTTP POST para enviar credenciales
        headers: {
          'Content-Type': 'application/json', // Indicamos que enviamos JSON
        },
        body: JSON.stringify({
          email: username,  // Enviamos el username
          password: password,  // Enviamos el password
        }),
      });

      //  Verificamos si la respuesta fue exitosa (status 200-299)
      if (response.ok) {
        //  Login exitoso: obtenemos los datos del usuario
        const userData = await response.json();

        //  Guardamos token simulado (la API no devuelve token, pero podemos usar el id)
        const token = `user_${userData.id}_${Date.now()}`;
        localStorage.setItem('token', token);

        //  Guardamos también los datos del usuario en localStorage
        // Para que estén disponibles cuando se recargue la página
        localStorage.setItem('userData', JSON.stringify({
          id: userData.id,
          name: userData.name,
          lastName: userData.lastName,
          email: userData.email,
          phone: userData.phone,
          role: userData.role,
          fullName: `${userData.name} ${userData.lastName}`
        }));

        //  Actualizamos el estado con los datos reales de la API
        setIsAuthenticated(true);
        setUser({
          id: userData.id,
          name: userData.name,
          lastName: userData.lastName,
          email: userData.email,
          phone: userData.phone,
          role: userData.role,
        });

        //  Retornamos éxito
        return { success: true };

      } else {
        // Si la respuesta no es exitosa (por ejemplo, 401 Unauthorized o 400 Bad Request)
        // Intentamos obtener el mensaje de error de la respuesta JSON
        // SINTAXIS: await response.json().catch(() => ({}))
        // - response.json(): método que parsea la respuesta HTTP como JSON (retorna promesa)
        // - .catch(() => ({})): si falla el parsing, retorna objeto vacío en lugar de error
        // - await: espera a que se resuelva la promesa
        const errorData = await response.json().catch(() => ({}));
        // Retornamos un objeto indicando que el login falló, con el mensaje de error
        // o un mensaje por defecto si no hay mensaje específico
        return {
          success: false,
          message: errorData.message || 'Credenciales incorrectas'
        };
      }

    } catch (error) {
      console.error('Error en login:', error);
      return {
        success: false,
        message: 'Error de conexión. Verifica tu conexión a internet.'
      };
    }
  };

  // ------------------------------
  // Función de logout
  // ------------------------------
  const logout = () => {
    setIsAuthenticated(false);          // marcamos al usuario como no autenticado
    setUser(null);                      // borramos datos del usuario
    localStorage.removeItem('token');   // eliminamos token del almacenamiento
    localStorage.removeItem('userData'); //  eliminamos también datos del usuario
  };

  // ------------------------------
  // Función de registro
  // ------------------------------
  const register = async (userData) => {
    try {
      // Petición a la API para registrar usuario
      const response = await fetch(`${process.env.REACT_APP_API_URL}/users`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(userData), // Enviamos los datos del usuario
      });

      if (response.ok) {
        // Registro exitoso - automáticamente autenticamos al usuario
        // Intentamos hacer login con las mismas credenciales
        const loginResult = await login(userData.email, userData.password);
        
        if (loginResult.success) {
          return { success: true, message: 'Usuario registrado y autenticado exitosamente', login: true };
        } else {
          // Si el login falla, al menos el registro fue exitoso
          return { success: true, message: 'Usuario registrado exitosamente. Por favor inicia sesión.', login: false };
        }
      } else {
        // Error en el registro
        const errorData = await response.json().catch(() => ({}));
        return {
          success: false,
          message: errorData.message || 'Error al registrar usuario'
        };
      }
    } catch (error) {
      console.error('Error en registro:', error);
      return {
        success: false,
        message: 'Error de conexión. Verifica tu conexión a internet.'
      };
    }
  };

  // ------------------------------
  // Objeto "value" que contiene todo lo que queremos compartir
  // ------------------------------
 const value = {
  //  (lectura) ya que exponer setters permite modificaciones 
  // directas y no seria consistente el estado

  isAuthenticated,  // ← Solo valor
  user,            // ← Solo valor  
  loading,         // ← Solo valor

  // FUNCIONES (escritura controlada)
  login,           // ← Función que modifica estado internamente
  logout,          // ← Función que modifica estado internamente
  register,        // ← Función que registra nuevos usuarios
};

// ------------------------------
// Provider: entrega el contexto a todos los hijos
// ------------------------------

// <AuthContext.Provider value={value}>

// 1️ AuthContext
// - Es la constante que creamos al inicio del archivo usando `createContext()`:
//     const AuthContext = createContext();
// - Representa **el contexto de autenticación**, nuestra "caja global" de datos.

// 2️ .Provider
// - Cada contexto creado con createContext() automáticamente tiene un **componente Provider** asociado.
// - Es un componente especial que **entrega el contexto a todos los componentes hijos**.
// - Sintaxis: <NombreDelContexto.Provider value={...}> ... </NombreDelContexto.Provider>
//   En nuestro caso: <AuthContext.Provider value={value}> ... </AuthContext.Provider>

// 3 value
// - Es el objeto que queremos compartir con todos los hijos que estén dentro del Provider.
// - Contiene estado y funciones: isAuthenticated, user, loading, login, logout.

// 4 children
// - Son todos los componentes que estén dentro del Provider.
// - Estos componentes podrán acceder al contexto usando `useAuth()`.

// Ejemplo visual:
// <AuthContext.Provider value={value}>
//    <App />   <-- App y todos sus componentes hijos pueden usar useAuth()
// </AuthContext.Provider>

  return (
    <AuthContext.Provider value={value}>
      {children} {/* Renderizamos todos los hijos dentro del Provider */}
    </AuthContext.Provider>
  );
};

// ------------------------------
// 4 Exportar el contexto base
// ------------------------------
// Aquí estamos exportando **AuthContext**, que es el contexto base de autenticación.
// - Se exporta como "default export", lo que significa que otros archivos pueden importarlo sin llaves {}.
//   Ejemplo: import AuthContext from './AuthContext';
// - Default export se usa para el **elemento principal** del archivo.
// - Solo puede haber un default export por archivo.

//   Otros tipos de export:
// - Named export (export const ...) → permite exportar varios elementos por archivo.
//   Ejemplo: export const AuthProvider = (...) => { ... };
//   Se importan con llaves: import { AuthProvider, useAuth } from './AuthContext';
// - En este archivo, AuthProvider y useAuth ya se exportaron inline como named exports,
//   por eso no se vuelven a exportar aquí al final.

export default AuthContext;

