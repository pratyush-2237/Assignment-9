function BlogList({ blogs, editBlog, deleteBlog, viewBlog }) {
  if (blogs.length === 0) {
    return (
      <div className="empty-state">
        <h2>No Blogs Available</h2>
        <p>Create your first blog to get started!</p>
      </div>
    );
  }

  return (
    <div className="blog-grid">
      {blogs.map(blog => (
        <div className="blog-card" key={blog.id}>
          {blog.image && (
            <img
              src={blog.image}
              alt={blog.title}
              className="blog-image"
            />
          )}

          <div className="blog-content">
            <h3>{blog.title}</h3>

            <p className="author">
              By {blog.author}
            </p>

            <p className="description">
              {blog.content.slice(0, 120)}...
            </p>

            <p className="date">
              {blog.createdAt}
            </p>

            <div className="blog-actions">
              <button onClick={() => viewBlog(blog)}>
                View
              </button>

              <button onClick={() => editBlog(blog)}>
                Edit
              </button>

              <button
                className="delete-btn"
                onClick={() => deleteBlog(blog.id)}
              >
                Delete
              </button>
            </div>
          </div>
        </div>
      ))}
    </div>
  );
}

export default BlogList;