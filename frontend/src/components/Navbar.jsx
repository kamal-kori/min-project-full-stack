import { NavLink } from 'react-router-dom';

export default function Navbar() {
  return (
    <header className="site-header">
      <nav className="navbar container" aria-label="Main navigation">
        <NavLink className="brand-mark" to="/">
          <span className="brand-icon">C</span>
          <span>CAR<span className="accent">COLLECTION</span></span>
        </NavLink>
        <div className="nav-links">
          <NavLink to="/" end>Dashboard</NavLink>
          <NavLink to="/cars">Collection</NavLink>
          <NavLink to="/about">About</NavLink>
          <NavLink className="button button-small" to="/cars/new">＋ Add a car</NavLink>
        </div>
      </nav>
    </header>
  );
}
