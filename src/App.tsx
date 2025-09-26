import React from 'react';
import { BrowserRouter as Router, Route, Routes } from 'react-router-dom';
import Home from './pages/Home';
import RegistroEmpresa from './pages/RegistroEmpresa';
import Estetica from './pages/Estetica';
import Salud from './pages/Salud';
import Tecnico from './pages/Tecnico';
import Reserva from './pages/Reserva';
import GestionServicios from './pages/GestionServicios';
import Navbar from './components/Navbar';
import './Styles.css';

const App: React.FC = () => {
  return (
    <Router>
      <Navbar />
      <div className="home-container">
        {/* Barra de búsqueda */}
        <input type="text" placeholder="Buscar servicio..." className="search-bar" />
      </div>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/registro-empresa" element={<RegistroEmpresa />} />
        <Route path="/servicio/estetica" element={<Estetica />} />
        <Route path="/servicio/salud" element={<Salud />} />
        <Route path="/servicio/tecnico" element={<Tecnico />} />
        <Route path="/reserva/:id" element={<Reserva />} />
        <Route path="/gestionar-servicios" element={<GestionServicios />} />
      </Routes>
    </Router>
  );
};

export default App;
export {};