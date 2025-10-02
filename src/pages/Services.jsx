// src/pages/Services.jsx
import React, { useEffect, useState } from 'react';
import ServiceCard from '../components/ServiceCard';
import FilterBar from '../components/FilterBar';

function Services() {
  const [services, setServices] = useState([]);
  const [filtered, setFiltered] = useState([]);

  const [search, setSearch] = useState('');
  const [category, setCategory] = useState('');
  const [maxPrice, setMaxPrice] = useState(5000);

  useEffect(() => {
    fetch('http://localhost/service-manager/wp-json/wp/v2/services?_embed')
      .then(res => res.json())
      .then(data => {
        const formatted = data.map(service => ({
          id: service.id,
          title: service.title.rendered,
          // Remove <p> tags from content
          description: service.content.rendered.replace(/<[^>]+>/g, ''),
          price: service.acf?.price || 0,
          category: service.acf?.category || '',
          image:
            service._embedded &&
            service._embedded['wp:featuredmedia'] &&
            service._embedded['wp:featuredmedia'][0].source_url
              ? service._embedded['wp:featuredmedia'][0].source_url
              : ''
        }));
        setServices(formatted);
        setFiltered(formatted);
      })
      .catch(err => console.error('Error fetching services:', err));
  }, []);

  useEffect(() => {
    const filteredData = services.filter(service => {
      const matchesSearch = service.title.toLowerCase().includes(search.toLowerCase());
      const matchesCategory = category === '' || service.category === category;
      const matchesPrice = service.price <= parseInt(maxPrice);

      return matchesSearch && matchesCategory && matchesPrice;
    });

    setFiltered(filteredData);
  }, [search, category, maxPrice, services]);

  return (
    <div style={{ padding: '2rem' }}>
      <h2>Our Services</h2>
      <FilterBar
        search={search}
        category={category}
        maxPrice={maxPrice}
        onSearchChange={setSearch}
        onCategoryChange={setCategory}
        onPriceChange={setMaxPrice}
      />

      <div className="services-grid" style={{
        display: 'flex',
        flexWrap: 'wrap',
        gap: '1.5rem'
      }}>
        {filtered.length > 0 ? (
          filtered.map(service => (
            <ServiceCard key={service.id} service={service} />
          ))
        ) : (
          <p>No services found.</p>
        )}
      </div>
    </div>
  );
}

export default Services;
