// src/components/FilterBar.jsx
import React from 'react';

function FilterBar({ search, category, maxPrice, onSearchChange, onCategoryChange, onPriceChange }) {
  return (
    <div className="filter-bar" style={{
      marginBottom: '20px',
      display: 'flex',
      flexWrap: 'wrap',
      gap: '1rem',
      alignItems: 'center'
    }}>
      <input
        type="text"
        placeholder="Search services..."
        value={search}
        onChange={(e) => onSearchChange(e.target.value)}
        style={{ padding: '8px', flex: '1' }}
      />

      <select
        value={category}
        onChange={(e) => onCategoryChange(e.target.value)}
        style={{ padding: '8px' }}
      >
        <option value="">All Categories</option>
        <option value="Massage">Massage</option>
        <option value="Skin Care">Skin Care</option>
        <option value="Wellness">Wellness</option>
      </select>

      <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
        <input
          type="range"
          min="1000"
          max="5000"
          value={maxPrice}
          onChange={(e) => onPriceChange(e.target.value)}
        />
        <span>₹{maxPrice}</span>
      </div>
    </div>
  );
}

export default FilterBar;
