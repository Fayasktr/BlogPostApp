import Navbar from "../components/Navbar";
import "./Styles/MyBlogs.css";
import { useEffect, useState } from "react";
import { getUserBlogs, deleteBlog } from "../services/blogService";
import { useAuth } from "../context/AuthContext";
import type { Blog } from "../types/blogs";
import { Link } from "react-router-dom";

function MyBlogs() {
  const { currentUser } = useAuth();
  const [blogs, setBlogs] = useState<Blog[]>([]);
  const [loading, setLoading] = useState<boolean>(true);

  const [selectedBlogId, setSelectedBlogId] = useState<string | null>(null);
  const [isDeleting, setIsDeleting] = useState<boolean>(false);

  useEffect(() => {
    async function fetchUserPosts() {
      if (!currentUser) return;
      try {
        setLoading(true);
        const data = await getUserBlogs(currentUser.uid);
        setBlogs(data);
      } catch (error: any) {
        console.log("Error fetching your blogs", error);
      } finally {
        setLoading(false);
      }
    }
    fetchUserPosts();
  }, [currentUser]);

  const openDeleteModal = (id?: string) => {
    if (id) setSelectedBlogId(id);
  };

  const closeDeleteModal = () => {
    setSelectedBlogId(null);
  };

  const handleConfirmDelete = async () => {
    if (!selectedBlogId) return;
    setIsDeleting(true);
    try {
      const result = await deleteBlog(selectedBlogId);
      if (result.success) {
        setBlogs((prev) => prev.filter((blog) => blog.id !== selectedBlogId));
        closeDeleteModal();
      } else {
        alert("Failed to delete blog: " + result.message);
      }
    } finally {
      setIsDeleting(false);
    }
  };

  return (
    <>
      <Navbar />
      <div className="my-blogs-page">
        <div className="my-blogs-container">
          <div className="my-blogs-header">
            <div>
              <h1>My Blogs</h1>
              <p>Manage and organize all your published posts</p>
            </div>
            <Link to="/blogs-editor" className="create-blog-btn">
              + Create Blog
            </Link>
          </div>

          {loading ? (
            <div style={{ textAlign: "center", padding: "40px", color: "#6b7280" }}>
              Loading your blogs...
            </div>
          ) : blogs.length === 0 ? (
            <div
              style={{
                textAlign: "center",
                padding: "40px",
                background: "white",
                borderRadius: "12px",
                border: "1px solid #e5e7eb",
                color: "#6b7280",
              }}
            >
              <h3>You haven't written any blogs yet.</h3>
              <p style={{ margin: "8px 0 16px" }}>Start writing your first blog post today!</p>
              <Link to="/blogs-editor" className="create-blog-btn">
                Write a Blog
              </Link>
            </div>
          ) : (
            <div className="my-blogs-list">
              {blogs.map((blog) => (
                <div className="my-blog-card" key={blog.id}>
                  <div className="my-blog-info">
                    <span className="blog-category">{blog.category}</span>
                    <h2>{blog.title}</h2>
                    <p>{blog.content}</p>
                    <span className="blog-date">
                      Published on {blog.createdAt ? new Date(blog.createdAt).toLocaleDateString() : "Recent"}
                    </span>
                  </div>
                  <div className="my-blog-actions">
                    <Link to={`/blogs-editor/${blog.id}`} className="edit-btn">
                      Edit
                    </Link>
                    <button
                      className="delete-btn"
                      onClick={() => openDeleteModal(blog.id)}
                    >
                      Delete
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>

      {selectedBlogId && (
        <div className="modal-overlay" onClick={closeDeleteModal}>
          <div className="modal-card" onClick={(e) => e.stopPropagation()}>
            <div className="modal-icon">⚠️</div>
            <h3>Delete Blog Post?</h3>
            <p>Are you sure you want to delete this blog? This action cannot be undone.</p>
            <div className="modal-actions">
              <button
                type="button"
                className="modal-cancel-btn"
                onClick={closeDeleteModal}
                disabled={isDeleting}
              >
                Cancel
              </button>
              <button
                type="button"
                className="modal-delete-btn"
                onClick={handleConfirmDelete}
                disabled={isDeleting}
              >
                {isDeleting ? "Deleting..." : "Yes, Delete"}
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}

export default MyBlogs;