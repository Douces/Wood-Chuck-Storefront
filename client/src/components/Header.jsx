import { Link, NavLink } from "react-router-dom";
import "./Header.css";

function Header() {
  return (
    <header className="site-header">
      <Link to="/" className="site-brand">
        <img src="/images/logo.jpg" alt="" className="site-logo" />
        <span className="site-title">Wood Chuck</span>
      </Link>

      <nav className="site-nav">
        <NavLink to="/" end>Home</NavLink>
        <NavLink to="/gallery">Gallery</NavLink>
        <NavLink to="/request">Request a Project</NavLink>
      </nav>

      <div className="header-account" role="img" aria-label="Account">
        <svg viewBox="0 0 24 24" aria-hidden="true">
          <circle cx="12" cy="8" r="4" />
          <path d="M4 21a8 8 0 0 1 16 0z" />
        </svg>
      </div>
    </header>
  );
}

export default Header;
