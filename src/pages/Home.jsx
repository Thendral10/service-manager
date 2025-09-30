// src/pages/Home.jsx
import React from 'react';
import './Home.css'; // We'll use this for styling

function Home() {
  return (
    <div className="home">
      <section className="hero-banner">
        <div className="hero-content">
          <h1 className="brand-name">Welcome to Service Manager</h1>
          <p className="tagline">
            Your one-stop portal for wellness services and industry insights.
          </p>
        </div>
      </section>
    </div>
  );
}

export default Home;
