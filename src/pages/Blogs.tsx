import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import Navbar from "../components/Navbar";
import { getAllBlogs, subscribeToBlogs } from "../services/blogService";
import type { Blog } from "../types/blogs";
import "./Styles/Blogs.css";

function Blogs() {
  const [blogs, setBlogs] = useState<Blog[]>([]);
  const [loading, setLoading] = useState<boolean>(true);

  useEffect(() => {
    setLoading(true);
    const unsubscribe = subscribeToBlogs((data) => {
      setBlogs(data);
      setLoading(false);
    });
    return () => unsubscribe();
  }, []);


  useEffect(() => {
    async function fetchBlogs() {
      try {
        setLoading(true);
        const data = await getAllBlogs();
        setBlogs(data);
      } catch (error) {
        console.error("Error loading blogs:", error);
      } finally {
        setLoading(false);
      }
    }

    fetchBlogs();
  }, []);

  return (
    <>
      <Navbar />
      <div className="blogs-page">
        <div className="blogs-container">
          <div className="blogs-header">
            <div>
              <h1>Blogs</h1>
              <p>Explore the latest blog posts</p>
            </div>

            <Link to="/blogs-editor" className="create-blog-btn">
              + Create Blog
            </Link>
          </div>

          {loading ? (
            <div style={{ textAlign: "center", padding: "50px", color: "#6b7280" }}>
              Loading blogs...
            </div>
          ) : blogs.length === 0 ? (
            <div style={{ textAlign: "center", padding: "50px", color: "#6b7280", background: "white", borderRadius: "12px", border: "1px solid #e5e7eb" }}>
              <h3>No blogs published yet.</h3>
              <p style={{ marginTop: "8px" }}>Be the first to share your thoughts!</p>
              <Link to="/blogs-editor" className="create-blog-btn" style={{ display: "inline-block", marginTop: "16px" }}>
                Write a Blog
              </Link>
            </div>
          ) : (
            <div className="blogs-grid">
              {blogs.map((blog) => (
                <article className="blog-card" key={blog.id}>
                  <div className="blog-content">
                    <span className="blog-category">{blog.category || "General"}</span>
                    <h2>{blog.title}</h2>
                    <p>{blog.content}</p>
                    <div className="blog-footer">
                      <span>By {blog.authorName || "Anonymous"}</span>
                      <span>{blog.createdAt ? new Date(blog.createdAt).toLocaleDateString() : "Recent"}</span>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          )}
        </div>
      </div>
    </>
  );
}

export default Blogs;