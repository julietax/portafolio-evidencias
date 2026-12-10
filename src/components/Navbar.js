import React from 'react';
import { NavLink } from 'react-router-dom';

// Barra de navegación fija con links a cada página del portafolio.
// NavLink agrega automáticamente la clase "active" al link de la página actual.
function Navbar() {
  return (
    <nav className="navbar">
      <NavLink to="/" className="navbar-title">Portafolio de Evidencias</NavLink>
      <ul className="navbar-links">
        <li><NavLink to="/introduccion">Introducción</NavLink></li>
        <li><NavLink to="/objetivos">Objetivos</NavLink></li>
        <li><NavLink to="/evidencias">Evidencias</NavLink></li>
        <li><NavLink to="/reflexion">Reflexión final</NavLink></li>
        <li><NavLink to="/conclusion">Conclusión</NavLink></li>
        <li><NavLink to="/anexos">Anexos</NavLink></li>
      </ul>
    </nav>
  );
}

export default Navbar;
