import React from 'react';
import { Link } from 'react-router-dom';

const ServiceCard: React.FC<{ title: string; image: string; link: string }> = ({ title, image, link }) => (
  <div className="service-card">
    <img src={image} alt={title} />
    <h3>{title}</h3>
    <Link to={link}>Ver más</Link>
  </div>
);

export default ServiceCard;
