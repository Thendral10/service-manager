// src/components/BlogCard.jsx
import React from 'react';
import { Link } from 'react-router-dom';

function BlogCard({ blog }) {
      const featuredImage = blog._embedded?.['wp:featuredmedia']?.[0]?.source_url;

  return (
    <div style={{
      border: '1px solid #ddd',
      borderRadius: '8px',
      padding: '16px',
      width: '300px',
      background: '#fff'
    }}>
       {featuredImage && (
        <img
          src={featuredImage}
          alt={blog.title.rendered}
          style={{ width: '100%', height: '180px', objectFit: 'cover', borderRadius: '4px' }}
        />
      )}
      <h3 style={{ marginTop: '10px' }}>{blog.title.rendered}</h3>
      <div dangerouslySetInnerHTML={{ __html: blog.excerpt.rendered }} />
      <Link to={`/blog/${blog.id}`}>Read More</Link>
    </div>
  );
}

export default BlogCard;
