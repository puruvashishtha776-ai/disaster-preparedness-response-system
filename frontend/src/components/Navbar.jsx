import { Link, useNavigate, useLocation } from "react-router-dom";

function Navbar() {
  const navigate = useNavigate();
  const location = useLocation();

  function handleLogout() {
    navigate("/login");
  }

  function isActive(path) {
    return location.pathname === path;
  }

  return (
    <nav className="navbar">
      <div className="navbar-container">

        {/* Logo */}
        <Link to="/" className="navbar-logo">
          <span className="navbar-logo-icon">🛡️</span>

          <span className="navbar-brand">
            Safe<span>Zone</span>
          </span>
        </Link>

        {/* Navigation */}
        <div className="navbar-links">

          <Link
            to="/"
            className={isActive("/") ? "active" : ""}
          >
            Home
          </Link>

          <Link
            to="/disaster-guide"
            className={isActive("/disaster-guide") ? "active" : ""}
          >
            Guides
          </Link>

          <Link
            to="/quiz"
            className={isActive("/quiz") ? "active" : ""}
          >
            Quiz
          </Link>

          <Link
            to="/alerts"
            className={isActive("/alerts") ? "active" : ""}
          >
            Alerts
          </Link>

          <Link
            to="/contacts"
            className={isActive("/contacts") ? "active" : ""}
          >
            Contacts
          </Link>

          <Link to="/login" className="navbar-login">
            Login
          </Link>

          <Link to="/signup" className="navbar-cta">
            Get Started
          </Link>

        </div>

      </div>
    </nav>
  );
}

export default Navbar;