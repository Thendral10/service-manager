// src/components/ServiceCard.jsx
import React from 'react';

function ServiceCard({ service }) {
  return (
    <div className="service-card" style={{
      border: '1px solid #ddd',
      borderRadius: '8px',
      padding: '16px',
      width: '300px',
      background: '#fff'
    }}>
      <img
        src={service.image}
        alt={service.title}
        style={{ width: '100%', height: '200px', objectFit: 'cover', borderRadius: '4px' }}
      />
      <h3 style={{ marginTop: '10px' }}>{service.title}</h3>
      <p>{service.description}</p>
      <p><strong>Price:</strong> ₹{service.price}</p>
      <p><strong>Category:</strong> {service.category}</p>
    </div>
  );
}

export default ServiceCard;
