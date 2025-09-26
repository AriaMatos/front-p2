import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { getBusinesses } from '../services/api'; // Importa la función para obtener negocios

const Tecnico: React.FC = () => {
  const [businesses, setBusinesses] = useState<any[]>([]);

  useEffect(() => {
    // Llamar a la función para obtener los negocios simulados
    getBusinesses().then((data) => {
      setBusinesses(data);
    }).catch((error) => {
      console.error('Error al obtener los negocios:', error);
    });
  }, []);

  return (
    <div className="servicio-page">
      <h2>Negocios Técnicos del Hogar</h2>
      {businesses.length === 0 ? (
        <p>No hay negocios registrados para este servicio.</p>
      ) : (
        businesses.map((business) => (
          <div key={business.id} className="business-card">
            <h3>{business.displayName}</h3>
            <p>{business.description}</p>
            <p>Precio: {business.services[0].price} USD</p>
            <Link to={`/reserva/${business.id}`}>Reservar</Link>
          </div>
        ))
      )}
    </div>
  );
};

export default Tecnico;
export {}; // Asegura que sea tratado como un módulo
