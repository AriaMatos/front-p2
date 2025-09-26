import React from 'react';
import { Link } from 'react-router-dom';

const Navbar: React.FC = () => {
  return (
    <nav>
      <h1>ServiciosYa</h1>
      <ul>
        <li><Link to="/">Inicio</Link></li>
        <li><Link to="/registro-empresa">Registrar Empresa</Link></li>
        <li><Link to="/gestionar-servicios">Gestionar Servicios</Link></li>
      </ul>
    </nav>
  );
};

export default Navbar;
