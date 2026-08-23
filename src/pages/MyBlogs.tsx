import "./Styles/MyBlogs.css";

function MyBlogs() {
  return (
    <div className="my-blogs-page">
      <div className="my-blogs-container">
        <div className="my-blogs-header">
          <div>
            <h1>My Blogs</h1>
            <p>Manage all your blog posts</p>
          </div>

          <button className="create-blog-btn">
            + Create Blog
          </button>
        </div>

        <div className="my-blogs-list">
          <div className="my-blog-card">
            <div className="my-blog-info">
              <span className="blog-category">Technology</span>

              <h2>Getting Started with React</h2>

              <p>
                Learn the fundamentals of React and build modern web
                applications using components.
              </p>

              <span className="blog-date">Published on Aug 23, 2026</span>
            </div>

            <div className="my-blog-actions">
              <button className="edit-btn">Edit</button>
              <button className="delete-btn">Delete</button>
            </div>
          </div>

          <div className="my-blog-card">
            <div className="my-blog-info">
              <span className="blog-category">JavaScript</span>

              <h2>Understanding Async JavaScript</h2>

              <p>
                A simple explanation of promises and async/await in
                JavaScript.
              </p>

              <span className="blog-date">Published on Aug 20, 2026</span>
            </div>

            <div className="my-blog-actions">
              <button className="edit-btn">Edit</button>
              <button className="delete-btn">Delete</button>
            </div>
          </div>

          <div className="my-blog-card">
            <div className="my-blog-info">
              <span className="blog-category">Web Development</span>

              <h2>Building Better Web Apps</h2>

              <p>
                Practical ideas for creating maintainable and scalable
                web applications.
              </p>

              <span className="blog-date">Published on Aug 18, 2026</span>
            </div>

            <div className="my-blog-actions">
              <button className="edit-btn">Edit</button>
              <button className="delete-btn">Delete</button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default MyBlogs;