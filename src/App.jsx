import { useEffect, useState } from "react";

import Navbar from "./components/Navbar";
import BlogForm from "./components/BlogForm";
import BlogList from "./components/BlogList";
import BlogDetails from "./components/BlogDetails";

import "./App.css";

const API_URL = "https://assignment-9-e1xo.onrender.com/blogs";

function App() {
  const [blogs, setBlogs] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [search, setSearch] = useState("");
  const [editingBlog, setEditingBlog] = useState(null);
  const [selectedBlog, setSelectedBlog] = useState(null);

  const fetchBlogs = async () => {
    try {
      setLoading(true);
      setError("");

      const response = await fetch(API_URL);

      if (!response.ok) {
        throw new Error("Failed to fetch blogs");
      }

      const data = await response.json();
      setBlogs(data);
    } catch (err) {
      setError("Unable to connect to the server. Please start JSON Server.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchBlogs();
  }, []);

  const addBlog = async (blog) => {
    try {
      const response = await fetch(API_URL, {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify(blog)
      });

      if (!response.ok) {
        throw new Error("Failed to create blog");
      }

      const newBlog = await response.json();
      setBlogs(prev => [newBlog, ...prev]);
      setError("");
    } catch (err) {
      setError("Unable to publish blog. Please try again.");
    }
  };

  const updateBlog = async (id, updatedBlog) => {
    try {
      const response = await fetch(`${API_URL}/${id}`, {
        method: "PUT",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify(updatedBlog)
      });

      if (!response.ok) {
        throw new Error("Failed to update blog");
      }

      const data = await response.json();

      setBlogs(prev =>
        prev.map(blog => blog.id === id ? data : blog)
      );

      setEditingBlog(null);
      setError("");
    } catch (err) {
      setError("Unable to update blog. Please try again.");
    }
  };

  const deleteBlog = async (id) => {
    if (!window.confirm("Are you sure you want to delete this blog?")) {
      return;
    }

    try {
      const response = await fetch(`${API_URL}/${id}`, {
        method: "DELETE"
      });

      if (!response.ok) {
        throw new Error("Failed to delete blog");
      }

      setBlogs(prev => prev.filter(blog => blog.id !== id));
      setError("");
    } catch (err) {
      setError("Unable to delete blog. Please try again.");
    }
  };

  const filteredBlogs = blogs.filter(blog =>
    blog.title.toLowerCase().includes(search.toLowerCase()) ||
    blog.content.toLowerCase().includes(search.toLowerCase()) ||
    blog.author.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="app">
      <Navbar />

      <main className="container">

        <section className="hero">
          <h1>Welcome to BlogSpace</h1>
          <p>Create, share and explore amazing stories.</p>
        </section>

        <BlogForm
          addBlog={addBlog}
          updateBlog={updateBlog}
          editingBlog={editingBlog}
          cancelEdit={() => setEditingBlog(null)}
        />

        <section className="blogs-section">
          <div className="blog-heading">
            <h2>Explore Blogs</h2>

            <input
              type="text"
              placeholder="Search blogs..."
              value={search}
              onChange={e => setSearch(e.target.value)}
            />
          </div>

          {loading && (
            <div className="loading">
              Loading blogs...
            </div>
          )}

          {error && (
            <div className="error-message">
              {error}
              <button onClick={fetchBlogs}>Retry</button>
            </div>
          )}

          {!loading && !error && (
            <BlogList
              blogs={filteredBlogs}
              editBlog={setEditingBlog}
              deleteBlog={deleteBlog}
              viewBlog={setSelectedBlog}
            />
          )}
        </section>

      </main>

      {selectedBlog && (
        <BlogDetails
          blog={selectedBlog}
          close={() => setSelectedBlog(null)}
        />
      )}
    </div>
  );
}

export default App;