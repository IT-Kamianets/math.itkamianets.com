import { Link, NavLink } from 'react-router-dom';

const links = [
  { to: '/practice', label: 'Практика' },
  { to: '/theory', label: 'Теорія' },
  { to: '/glossary', label: 'Глосарій' },
  { to: '/profile', label: 'Профіль' },
];

export default function Navbar() {
  return (
    <header className="site-header">
      <div className="nav-shell">
        <Link to="/" className="brand" aria-label="MathAdd — головна">
          <span className="brand-icon" aria-hidden="true">📐</span>
          <span><span className="brand-math">Math</span><span className="brand-add">Add</span></span>
        </Link>

        <nav className="nav-links hidden md:flex" aria-label="Основна навігація">
          {links.map(({ to, label }) => (
            <NavLink key={to} to={to} className={({ isActive }) => `nav-link${isActive ? ' nav-link--active' : ''}`}>
              {label}
            </NavLink>
          ))}
        </nav>
      </div>
    </header>
  );
}
