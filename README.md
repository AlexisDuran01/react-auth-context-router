# React Authentication App con Context API y React Router

Una aplicación React que demuestra autenticación de usuarios usando Context API para manejo de estado global y React Router para navegación SPA.

## 🚀 Tecnologías Utilizadas

### Frontend
- **React 19** - Framework principal
- **React Router DOM** - Navegación y routing
- **React Bootstrap** - Componentes UI
- **Context API** - Manejo de estado global de autenticación

### Backend
- **ASP.NET Core Minimal API** 
- **Desplegado en SmarterASP.NET**
- **Sin base de datos** 
- **Sin seguridad- fuera del alcance** 


## 🔐 Sistema de Autenticación

### Context API
- **`createContext`** - Crea el contexto de autenticación
- **`useContext`** - Hook para acceder al contexto
- **`Provider`** - Envuelve la app para compartir estado

### Funcionalidades
- Login y registro de usuarios
- Autenticación automática después del registro
- Logout con limpieza de estado
- Protección de rutas basada en autenticación
- Roles de usuario (admin/user)

## 🛣️ Routing (React Router)

### Componentes principales
- **`BrowserRouter`** - Router principal para SPA
- **`Routes`** - Contenedor de rutas
- **`Route`** - Definición individual de rutas
- **`Link`** - Navegación programática

### Rutas configuradas
- `/` - Home (público con contenido condicional)
- `/login` - Login
- `/register` - Registro
- `/*` - Not Found


## 🏗️ Arquitectura

### Estado Global
El estado de autenticación se maneja centralizadamente en `AuthContext.jsx`:
- Estado del usuario autenticado
- Funciones de login/register/logout
- Loading states
- Persistencia en localStorage

## 🎯 Características Destacadas

- ✅ Autenticación con Context API
- ✅ Routing SPA completo
- ✅ UI responsive con Bootstrap
- ✅ Manejo de errores y loading states

## 📚 Aprendizaje

Este proyecto demuestra conceptos fundamentales de React:
- Context API para estado global
- React Router para navegación
- Integración con APIs externas
- Manejo de formularios 

