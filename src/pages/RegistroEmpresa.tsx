import React, { useState } from 'react';

const RegistroEmpresa: React.FC = () => {
  const [businessName, setBusinessName] = useState('');
  const [description, setDescription] = useState('');
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');
  const [serviceName, setServiceName] = useState('');
  const [servicePrice, setServicePrice] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Aquí iría la lógica para enviar los datos al backend
  };

  return (
    <div className="form-container">
      <h2>Registra tu empresa</h2>
      <form onSubmit={handleSubmit}>
        <input 
          type="text" 
          value={businessName} 
          onChange={(e) => setBusinessName(e.target.value)} 
          placeholder="Nombre Comercial" 
          className="form-input"
        />
        <textarea 
          value={description} 
          onChange={(e) => setDescription(e.target.value)} 
          placeholder="Descripción" 
          className="form-input"
        />
        <input 
          type="text" 
          value={phone} 
          onChange={(e) => setPhone(e.target.value)} 
          placeholder="Teléfono" 
          className="form-input"
        />
        <input 
          type="email" 
          value={email} 
          onChange={(e) => setEmail(e.target.value)} 
          placeholder="Correo Electrónico" 
          className="form-input"
        />
        <input 
          type="text" 
          value={serviceName} 
          onChange={(e) => setServiceName(e.target.value)} 
          placeholder="Servicio" 
          className="form-input"
        />
        <input 
          type="number" 
          value={servicePrice} 
          onChange={(e) => setServicePrice(e.target.value)} 
          placeholder="Precio" 
          className="form-input"
        />
        <button type="submit" className="form-submit-btn">Registrar</button>
      </form>
    </div>
  );
};

export default RegistroEmpresa;
export {};