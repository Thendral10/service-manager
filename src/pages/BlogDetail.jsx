// src/pages/BlogDetail.jsx
import React, { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';

function BlogDetail() {
  const { id } = useParams();
  const [blog, setBlog] = useState(null);

  useEffect(() => {
     fetch(`http://localhost/service-manager/wp-json/wp/v2/posts/${id}?_embed`)
      .then(res => res.json())
      .then(data => setBlog(data))
      .catch(err => console.error("Error fetching blog:", err));
  }, [id]);

  if (!blog) return <p>Loading blog post...</p>;

  // Featured image from WP REST API
  const featuredImage = blog._embedded?.['wp:featuredmedia']?.[0]?.source_url;


  return (
    <div style={{ padding: '2rem' }}>
        <h2>{blog.title.rendered}</h2>
        {featuredImage && (
        <img
          src={featuredImage}
          alt={blog.title.rendered}
          style={{
            width: '100%',
            maxHeight: '400px',
            objectFit: 'cover',
            borderRadius: '4px',
          }}
        />
      )}
     
      <div
        style={{ marginTop: '20px' }}
        dangerouslySetInnerHTML={{ __html: blog.content.rendered }}
      />
    </div>
  );
}

export default BlogDetail;

