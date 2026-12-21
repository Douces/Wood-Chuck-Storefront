import { Link, NavLink } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import './Header.css';

function Header() {
  const { user } = useAuth();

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

      <div className="account-menu">
        <button
          type="button"
          className="header-account"
          aria-label="Account menu"
        >
          <svg viewBox="0 0 24 24" aria-hidden="true">
            <circle cx="12" cy="8" r="4" />
            <path d="M4 21a8 8 0 0 1 16 0z" />
          </svg>
        </button>

        <div className="account-dropdown">
          <ul>
            {user ? (
              <>
                <li>
                  <Link to="/account">My Account</Link>
                </li>
                <li>
                  <Link to="/orders">My Orders</Link>
                </li>
              </>
            ) : (
              <li>
                <Link to="/login">Login / Create Account</Link>
              </li>
            )}
          </ul>
        </div>
      </div>
    </header>
  );
}

export default Header;