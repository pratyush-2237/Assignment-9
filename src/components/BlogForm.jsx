import { useEffect, useState } from "react";

function BlogForm({ addBlog, updateBlog, editingBlog, cancelEdit }) {
  const [title, setTitle] = useState("");
  const [author, setAuthor] = useState("");
  const [content, setContent] = useState("");
  const [image, setImage] = useState("");
  const [video, setVideo] = useState("");

  const wordCount = content.trim()
    ? content.trim().split(/\s+/).length
    : 0;

  useEffect(() => {
    if (editingBlog) {
      setTitle(editingBlog.title);
      setAuthor(editingBlog.author);
      setContent(editingBlog.content);
      setImage(editingBlog.image || "");
      setVideo(editingBlog.video || "");
    }
  }, [editingBlog]);

  const handleSubmit = (e) => {
    e.preventDefault();

    if (wordCount > 1000) {
      alert("Blog content cannot exceed 1000 words");
      return;
    }

    const blog = {
      title,
      author,
      content,
      image,
      video,
      createdAt: editingBlog
        ? editingBlog.createdAt
        : new Date().toISOString().split("T")[0]
    };

    if (editingBlog) {
      updateBlog(editingBlog.id, blog);
    } else {
      addBlog(blog);
    }

    setTitle("");
    setAuthor("");
    setContent("");
    setImage("");
    setVideo("");
  };

  return (
    <div className="form-container">
      <h2>{editingBlog ? "Edit Blog" : "Create New Blog"}</h2>

      <form onSubmit={handleSubmit}>
        <label>Blog Title</label>
        <input
          type="text"
          placeholder="Enter blog title"
          value={title}
          onChange={e => setTitle(e.target.value)}
          required
        />

        <label>Author Name</label>
        <input
          type="text"
          placeholder="Enter author name"
          value={author}
          onChange={e => setAuthor(e.target.value)}
          required
        />

        <label>Blog Content</label>
        <textarea
          placeholder="Write your blog here..."
          value={content}
          onChange={e => setContent(e.target.value)}
          required
          rows="7"
        />

        <p className={wordCount > 1000 ? "word-error" : "word-count"}>
          {wordCount}/1000 words
        </p>

        <label>Image URL (Optional)</label>
        <input
          type="url"
          placeholder="Enter image URL"
          value={image}
          onChange={e => setImage(e.target.value)}
        />

        <label>Video URL (Optional)</label>
        <input
          type="url"
          placeholder="Enter video URL"
          value={video}
          onChange={e => setVideo(e.target.value)}
        />

        <button
          type="submit"
          className="submit-btn"
          disabled={wordCount > 1000}
        >
          {editingBlog ? "Update Blog" : "Publish Blog"}
        </button>

        {editingBlog && (
          <button
            type="button"
            className="cancel-btn"
            onClick={cancelEdit}
          >
            Cancel
          </button>
        )}
      </form>
    </div>
  );
}

export default BlogForm;