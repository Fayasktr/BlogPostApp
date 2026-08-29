import { Link } from "react-router-dom";
import "./Styles/NotFound.css";

function NotFound() {
    console.log("404")
  return (
    <div className="not-found-page">
      <div className="not-found-card">
        <h1>404</h1>

        <h2>Page Not Found</h2>

        <p>
          The page you're looking for doesn't exist or may have been moved.
        </p>

        <Link to="/blogs" className="not-found-btn">Go to Blogs</Link>
      </div>
    </div>
  );
}

export default NotFound;