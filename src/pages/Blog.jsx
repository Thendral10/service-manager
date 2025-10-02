// src/pages/Blog.jsx
import React, { useEffect, useState } from 'react';
import BlogCard from '../components/BlogCard';

function Blog() {
  const [blogs, setBlogs] = useState([]);

  useEffect(() => {
    fetch('http://localhost/service-manager/wp-json/wp/v2/posts?_embed')
      .then(res => res.json())
      .then(data => setBlogs(data));
  }, []);

  return (
    <div style={{ padding: '2rem' }}>
      <h2>Latest Blog Posts</h2>

      <div style={{ display: 'flex', flexWrap: 'wrap', gap: '1.5rem' }}>
        {blogs.length > 0 ? (
          blogs.map(blog => (
            <BlogCard key={blog.id} blog={blog} />
          ))
        ) : (
          <p>Loading blogs...</p>
        )}
      </div>
    </div>
  );
}

export default Blog;
