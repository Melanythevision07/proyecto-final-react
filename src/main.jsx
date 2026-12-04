import React from 'react';
import ReactDOM from 'react-dom/client';
import App from './App.jsx';
import './index.css';

/**
 * Punto de entrada del cliente: busca el elemento `#root` de index.html,
 * crea la raíz de React y renderiza la aplicación en modo estricto.
 *
 * La hoja global se carga aquí. No se registra IntersectionObserver en el
 * arranque actual; las transiciones de la interfaz proceden de CSS y Tailwind.
 */
ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
);
