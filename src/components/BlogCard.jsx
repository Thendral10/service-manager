// src/components/BlogCard.jsx
import React from 'react';
import { Link } from 'react-router-dom';

function BlogCard({ blog }) {
  return (
    <div style={{
      border: '1px solid #ddd',
      borderRadius: '8px',
      padding: '16px',
      width: '300px',
      background: '#fff'
    }}>
      <img
        src={blog.image}
        alt={blog.title}
        style={{ width: '100%', height: '180px', objectFit: 'cover', borderRadius: '4px' }}
      />
      <h3 style={{ marginTop: '10px' }}>{blog.title}</h3>
      <p>{blog.excerpt}</p>
      <Link to={`/blog/${blog.id}`}>Read More</Link>
    </div>
  );
}

export default BlogCard;
