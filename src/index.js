import React from 'react';
import ReactDOM from 'react-dom/client';
import './index.css';
import 'bootstrap/dist/css/bootstrap.min.css';
import App from './App';
import { AuthProvider } from './contexts/AuthContext';
import reportWebVitals from './reportWebVitals';

const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(
  <React.StrictMode>
    {/*
  AuthProvider: el "envoltorio" de autenticación

  Cómo funciona <AuthProvider><App /></AuthProvider>:

  1 React NO detecta que AuthProvider es un "Provider" 
     (componente especial que "entrega" el contexto a todos sus hijos).
     - Lo que sí hace es que, como AuthProvider es un componente funcional,
       automáticamente recibe como prop `children` todo lo que pongas entre sus etiquetas.
     - Esto funciona igual para cualquier componente funcional:
       <MiComponente><App /></MiComponente>
       → children = <App />

  2 AuthProvider envuelve `children` con <AuthContext.Provider value={value}>,
     haciendo que todos los componentes dentro puedan usar `useAuth()`.

  3 Resultado: todos los hijos acceden al contexto global sin props manuales.
*/}
    <AuthProvider>
      <App />
    </AuthProvider>
  </React.StrictMode>
);

// If you want to start measuring performance in your app, pass a function
// to log results (for example: reportWebVitals(console.log))
// or send to an analytics endpoint. Learn more: https://bit.ly/CRA-vitals
reportWebVitals();
