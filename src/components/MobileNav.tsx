import { NavLink } from 'react-router-dom';

const links = [
  { to: '/practice', label: 'Практика', icon: <><path d="M9 12 11 14 15 10" /><path d="M12 3 4.5 6v5c0 4.5 3.2 8.2 7.5 10 4.3-1.8 7.5-5.5 7.5-10V6L12 3Z" /></> },
  { to: '/theory', label: 'Теорія', icon: <><path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20" /><path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2Z" /><path d="M8 7h8M8 11h7" /></> },
  { to: '/glossary', label: 'Глосарій', icon: <><path d="M4 5.5A2.5 2.5 0 0 1 6.5 3H20v18H6.5A2.5 2.5 0 0 1 4 18.5v-13Z" /><path d="M8 7h8M8 11h8M8 15h5" /></> },
  { to: '/profile', label: 'Профіль', icon: <><circle cx="12" cy="8" r="4" /><path d="M5 21a7 7 0 0 1 14 0" /></> },
];

export default function MobileNav() {
  return (
    <nav className="mobile-nav fixed bottom-0 left-0 right-0 flex md:hidden" aria-label="Мобільна навігація">
      {links.map(({ to, label, icon }) => (
        <NavLink key={to} to={to} className={({ isActive }) => `mobile-nav-link${isActive ? ' mobile-nav-link--active' : ''}`}>
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
            {icon}
          </svg>
          <span>{label}</span>
        </NavLink>
      ))}
    </nav>
  );
}