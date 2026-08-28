import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { useForm } from "react-hook-form";
import { useAuth } from "../context/AuthContext";
import { createBlog, getBlogById, updateBlog } from "../services/blogService";
import Navbar from "../components/Navbar";
import "./Styles/BlogsEditor.css";

interface BlogFormData {
  title: string;
  category: string;
  content: string;
}

function BlogsEditor() {
  const { id } = useParams<{ id?: string }>();
  const isEditing = Boolean(id);

  const { currentUser } = useAuth();
  const navigate = useNavigate();
  const [error, setError] = useState<string>("");
  const [loadingBlog, setLoadingBlog] = useState<boolean>(isEditing);

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<BlogFormData>({
    defaultValues: {
      title: "",
      category: "",
      content: "",
    },
  });

  useEffect(() => {
    async function loadBlogData() {
      if (!id) return;
      try {
        setLoadingBlog(true);
        const blog = await getBlogById(id);
        if (blog) {
          reset({
            title: blog.title,
            category: blog.category,
            content: blog.content,
          });
        } else {
          setError("Blog not found");
        }
      } catch (e) {
        setError("Failed to fetch data");
      } finally {
        setLoadingBlog(false);
      }
    }

    loadBlogData();
  }, [id, reset]);

  const onSubmit = async (data: BlogFormData) => {
    if (!currentUser) {
      setError("You must be logged in to create a blog.");
      return;
    }

    setError("");
    try {
      if (isEditing && id) {
        const update = await updateBlog(id, {
          title: data.title,
          category: data.category.trim(),
          content: data.content,
        });

        if (update.success) {
          navigate("/myblogs");
        } else {
          setError(update.message || "Failed to update the blog");
        }
      } else {
        const response = await createBlog({
          title: data.title,
          category: data.category.trim(),
          content: data.content,
          authorId: currentUser.uid,
          authorName: currentUser.displayName || currentUser.email?.split("@")[0] || "Anonymous",
          createdAt: new Date().toISOString(),
        });

        if (response.success) {
          navigate("/blogs");
        } else {
          setError(response.message || "Failed to publish blog.");
        }
      }
    } catch (err: any) {
      setError("An unexpected error occurred.");
    }
  };

  if (loadingBlog) {
    return (
      <>
        <Navbar />
        <div style={{ textAlign: "center", padding: "60px", color: "#6b7280" }}>
          Loading blog details...
        </div>
      </>
    );
  }

  return (
    <>
      <Navbar />
      <div className="editor-page">
        <div className="editor-container">
          <div className="editor-header">
            <h1>{isEditing ? "Edit Blog" : "Create New Blog"}</h1>
            <p>{isEditing ? "Update your blog post" : "Share your ideas with the world"}</p>
          </div>

          {error && <div className="error-message">{error}</div>}

          <form className="blog-editor" onSubmit={handleSubmit(onSubmit)}>
            <div className="editor-group">
              <label htmlFor="title">Blog Title</label>
              <input
                id="title"
                placeholder="Enter an engaging title"
                {...register("title", { required: "Title is required" })}
              />
              {errors.title && <span className="field-error">{errors.title.message}</span>}
            </div>

            <div className="editor-group">
              <label htmlFor="category">Category</label>
              <input
                id="category"
                type="text"
                placeholder="e.g. Technology, Travel, Lifestyle, Coding"
                {...register("category", { required: "Category is required" })}
              />
              {errors.category && <span className="field-error">{errors.category.message}</span>}
            </div>

            <div className="editor-group">
              <label htmlFor="content">Content</label>
              <textarea
                id="content"
                placeholder="Write your blog story here..."
                {...register("content", { required: "Content is required" })}
              />
              {errors.content && <span className="field-error">{errors.content.message}</span>}
            </div>

            <div className="editor-actions">
              <button
                type="button"
                className="cancel-btn"
                onClick={() => navigate(isEditing ? "/myblogs" : "/blogs")}
              >
                Cancel
              </button>
              <button type="submit" className="publish-btn" disabled={isSubmitting}>
                {isSubmitting
                  ? isEditing ? "Updating..." : "Publishing..."
                  : isEditing ? "Update Blog" : "Publish Blog"}
              </button>
            </div>
          </form>
        </div>
      </div>
    </>
  );
}

export default BlogsEditor;
