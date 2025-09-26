import React, { useState, useEffect } from 'react';
import axios from 'axios';

const GestionServicios: React.FC = () => {
  const [services, setServices] = useState<any[]>([]);
  const [newService, setNewService] = useState({ name: '', description: '', price: 0, durationHours: 0, durationMinutes: 0 });

  useEffect(() => {
    // Cargar los servicios actuales de la empresa (debe ser un endpoint protegido)
    axios.get('/api/empresa/servicios').then((response) => {
      setServices(response.data);
    });
  }, []);

  const handleAddService = (e: React.FormEvent) => {
    e.preventDefault();
    // Lógica para agregar un nuevo servicio
    axios.post('/api/empresa/servicios', newService).then((response) => {
      setServices([...services, response.data]);
      setNewService({ name: '', description: '', price: 0, durationHours: 0, durationMinutes: 0 });
    });
  };

  return (
    <div className="form-container">
      <h2>Gestionar Servicios</h2>

      <h3>Agregar Nuevo Servicio</h3>
      <form onSubmit={handleAddService}>
        <input 
          type="text" 
          value={newService.name} 
          onChange={(e) => setNewService({ ...newService, name: e.target.value })} 
          placeholder="Nombre del servicio" 
          className="form-input"
        />
        <textarea 
          value={newService.description} 
          onChange={(e) => setNewService({ ...newService, description: e.target.value })} 
          placeholder="Descripción" 
          className="form-input"
        />
        <div className="duration-container">
          <input 
            type="number" 
            value={newService.durationHours} 
            onChange={(e) => setNewService({ ...newService, durationHours: parseInt(e.target.value) })}
            placeholder="Horas"
            className="form-input"
          />
          <input 
            type="number" 
            value={newService.durationMinutes} 
            onChange={(e) => setNewService({ ...newService, durationMinutes: parseInt(e.target.value) })}
            placeholder="Minutos"
            className="form-input"
          />
        </div>
        <input 
          type="number" 
          value={newService.price} 
          onChange={(e) => setNewService({ ...newService, price: parseFloat(e.target.value) })} 
          placeholder="Precio (USD)" 
          className="form-input"
        />
        <button type="submit" className="form-submit-btn">Agregar Servicio</button>
      </form>

      <h3>Servicios Registrados</h3>
      {services.length === 0 ? (
        <p>No tienes servicios registrados.</p>
      ) : (
        services.map((service) => (
          <div key={service.id} className="service-card">
            <h4>{service.name}</h4>
            <p>{service.description}</p>
            <p>Precio: {service.price} USD</p>
            <p>Duración: {service.durationHours} horas {service.durationMinutes} minutos</p>
            <button onClick={() => handleUpdateService(service.id)}>Actualizar</button>
          </div>
        ))
      )}
    </div>
  );
};

export default GestionServicios;
export {}; // Asegura que sea tratado como un módulo
