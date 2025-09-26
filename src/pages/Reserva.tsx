import React, { useState } from 'react';

const Reserva: React.FC = () => {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [service, setService] = useState('');
  const [date, setDate] = useState('');
  const [time, setTime] = useState('');

  const handleReservation = () => {
    // Aquí se puede agregar la lógica de la reserva
    console.log('Reserva realizada:', { name, email, service, date, time });
  };

  return (
    <div className="reserva">
      <h2>Reserva tu Servicio</h2>
      <form onSubmit={handleReservation}>
        <input 
          type="text" 
          value={name} 
          onChange={(e) => setName(e.target.value)} 
          placeholder="Tu nombre"
        />
        <input 
          type="email" 
          value={email} 
          onChange={(e) => setEmail(e.target.value)} 
          placeholder="Tu correo"
        />
        <select value={service} onChange={(e) => setService(e.target.value)}>
          <option value="servicio1">Servicio 1</option>
          <option value="servicio2">Servicio 2</option>
        </select>
        <input 
          type="date" 
          value={date} 
          onChange={(e) => setDate(e.target.value)} 
        />
        <input 
          type="time" 
          value={time} 
          onChange={(e) => setTime(e.target.value)} 
        />
        <button type="submit">Confirmar Reserva</button>
      </form>
    </div>
  );
};

export default Reserva;
export {};