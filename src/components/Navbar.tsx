import { useEffect, useState } from 'react';
import { onAuthStateChanged, type User } from 'firebase/auth';
import { Link, NavLink } from 'react-router-dom';
import { auth } from '../firebase';

const links = [
  { to: '/practice', label: 'Практика' },
  { to: '/theory', label: 'Теорія' },
  { to: '/glossary', label: 'Глосарій' },
  { to: '/leaderboard', label: 'Рейтинг' },
  { to: '/profile', label: 'Профіль' },
];

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [user, setUser] = useState<User | null>(null);

  useEffect(() => onAuthStateChanged(auth, setUser), []);

  return (
    <header className="site-header">
      <div className="nav-shell">
        <Link to="/" className="brand" aria-label="MathLearn — головна" onClick={() => setMenuOpen(false)}>
          <span className="brand-icon" aria-hidden="true">📐</span>
          <span><span className="brand-math">Math</span><span className="brand-learn">Learn</span></span>
        </Link>

        <nav className={`nav-links ${menuOpen ? 'nav-links--open' : ''}`} aria-label="Основна навігація">
          {links.map(({ to, label }) => (
          <NavLink key={to} to={to} onClick={() => setMenuOpen(false)} className={({ isActive }) => `nav-link${isActive ? ' nav-link--active' : ''}`}>
              {label === 'Профіль' && user && !user.isAnonymous && user.photoURL ? (
                <img src={user.photoURL} alt="" referrerPolicy="no-referrer" className="mr-2 inline-block size-6 rounded-full object-cover align-middle" />
              ) : label === 'Профіль' ? (
                <span className="mr-2 inline-block align-middle" aria-hidden="true">👤</span>
              ) : null}
              {label}
            </NavLink>
          ))}
        </nav>

        <button className="menu-toggle" type="button" aria-label={menuOpen ? 'Закрити меню' : 'Відкрити меню'} aria-expanded={menuOpen} onClick={() => setMenuOpen(!menuOpen)}>
          <span /><span /><span />
        </button>
      </div>
    </header>
  );
}
