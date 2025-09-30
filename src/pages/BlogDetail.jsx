// src/pages/BlogDetail.jsx
import React, { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';

function BlogDetail() {
  const { id } = useParams();
  const [blog, setBlog] = useState(null);

  useEffect(() => {
    fetch('/data/blogs.json')
      .then(res => res.json())
      .then(data => {
        const found = data.find(item => item.id === parseInt(id));
        setBlog(found);
      });
  }, [id]);

  if (!blog) return <p>Loading blog post...</p>;

  return (
    <div style={{ padding: '2rem' }}>
      <h2>{blog.title}</h2>
      <img
        src={blog.image}
        alt={blog.title}
        style={{ width: '100%', maxHeight: '400px', objectFit: 'cover', borderRadius: '4px' }}
      />
      <p style={{ marginTop: '20px' }}>{blog.content}</p>
    </div>
  );
}

export default BlogDetail;

