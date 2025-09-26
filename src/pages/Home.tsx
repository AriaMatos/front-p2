import React from 'react';
import { Link } from 'react-router-dom';
import ServiceCard from '../components/ServiceCard';

const Home: React.FC = () => {
  return (
    <div className="home-container">
      <header>
        <h1>ServiciosYa</h1>
        <p>Encuentra profesionales para servicios de Estética, Salud y Bienestar y Técnico del Hogar cerca de ti.</p>
        <Link to="/registro-empresa">¿Eres una empresa? Regístrate aquí</Link>
      </header>

      <div className="services-grid">
        <ServiceCard title="Estética" image="/assets/estetica.jpg" link="/servicio/estetica" />
        <ServiceCard title="Salud & Bienestar" image="/assets/salud.jpg" link="/servicio/salud" />
        <ServiceCard title="Técnico del Hogar" image="/assets/tecnico.jpg" link="/servicio/tecnico" />
      </div>
    </div>
  );
};

export default Home;
export {};