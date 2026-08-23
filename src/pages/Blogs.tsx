import Navbar from "../components/Navbar";
import "./Styles/Blogs.css";
import {Link} from 'react-router-dom';
function Blogs() {
  return (
    <>
    <Navbar/>
    <div className="blogs-page">
      <div className="blogs-container">
        <div className="blogs-header">
          <div>
            <h1>Blogs</h1>
            <p>Explore the latest blog posts</p>
          </div>

            <Link to="/blogs-editor" className="create-blog-btn">+ Create Blog</Link>

        </div>

        <div className="blogs-grid">
          <article className="blog-card">
            <div className="blog-content">
              <span className="blog-category">Technology</span>

              <h2>Getting Started with React</h2>

              <p>
                Learn the fundamentals of React and how to build modern
                web applications using components.
              </p>

              <div className="blog-footer">
                <span>By Fayas</span>
                <span>Aug 23, 2026</span>
              </div>
            </div>
          </article>

          <article className="blog-card">
            <div className="blog-content">
              <span className="blog-category">JavaScript</span>

              <h2>Understanding Async JavaScript</h2>

              <p>
                A simple explanation of promises, async/await, and
                asynchronous programming.
              </p>

              <div className="blog-footer">
                <span>By Fayas</span>
                <span>Aug 22, 2026</span>
              </div>
            </div>
          </article>

          <article className="blog-card">
            <div className="blog-content">
              <span className="blog-category">Web Development</span>

              <h2>Building Better Web Apps</h2>

              <p>
                Practical ideas for creating maintainable and scalable
                web applications.
              </p>

              <div className="blog-footer">
                <span>By Fayas</span>
                <span>Aug 20, 2026</span>
              </div>
            </div>
          </article>
        </div>
      </div>
    </div>
    </>
  );
}

export default Blogs;