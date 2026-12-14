
import React from "react";
import { useParams, Link } from "react-router-dom";
import blogs from "../data/blogs.json";

function BlogDetail() {
  const { id } = useParams();

  const blog = blogs.find((item) => item.id === Number(id));

  if (!blog) {
    return (
      <div className="not-found">
        <h2>Blog Not Found</h2>
        <Link to="/">Back to Blogs</Link>
      </div>
    );
  }

  return (
    <div className="detail-container">
      <Link to="/" className="back-link">
        ← Back to Blogs
      </Link>

      <article className="blog-article">
        <span className="category">{blog.category}</span>

        <h1>{blog.title}</h1>

        <div className="article-meta">
          <span>By {blog.author}</span>
          <span>{blog.date}</span>
        </div>

        <img
          src={blog.image}
          alt={blog.title}
          className="article-image"
        />

        <p className="article-description">
          {blog.description}
        </p>

        <div className="article-content">
          {blog.content}
        </div>
      </article>
    </div>
  );
}

export default BlogDetail;
