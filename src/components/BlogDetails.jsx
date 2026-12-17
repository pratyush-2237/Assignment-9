function BlogDetails({ blog, close }) {
  if (!blog) return null;

  return (
    <div className="modal-overlay">
      <div className="blog-modal">
        <button className="close-btn" onClick={close}>
          ✕
        </button>

        <h1>{blog.title}</h1>

        <p className="author">
          By {blog.author}
        </p>

        <p className="date">{blog.createdAt}</p>

        {blog.image && (
          <img
            src={blog.image}
            alt={blog.title}
            className="detail-image"
          />
        )}

        <p className="full-content">{blog.content}</p>

        {blog.video && (
          <div className="video-container">
            <iframe
              src={blog.video}
              title="Blog Video"
              allowFullScreen
            />
          </div>
        )}
      </div>
    </div>
  );
}

export default BlogDetails;