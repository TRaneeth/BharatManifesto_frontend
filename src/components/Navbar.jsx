import { Link } from "react-router-dom";

function Navbar() {
  return (
    <div className="navbar">
      <h2>Bharat Manifesto</h2>

      <div className="nav-links">
        <Link to="/">User Panel</Link>
        <Link to="/admin">Admin Panel</Link>
      </div>
    </div>
  );
}

export default Navbar;
