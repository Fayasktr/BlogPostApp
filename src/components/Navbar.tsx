import './Navbar.css'
import {Link} from "react-router-dom"

function Navbar() {
  return (
    <nav className="navbar">
      <div className="navbar-left">
        <h3>Hello, Username 👋</h3>
      </div>

      <div className="navbar-right">
        <Link className="my-blogs-btn" to="/myblogs">My blogs</Link>
        
        <button className="profile-btn" aria-label="Profile">
          👤
        </button>
      </div>
    </nav>
  );
}

export default Navbar;