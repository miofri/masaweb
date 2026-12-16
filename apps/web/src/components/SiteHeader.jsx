import { NavLink } from 'react-router-dom';

import Brand from './Brand.jsx';

// The header and footer use ordinary accessible links, not click handlers.
const navigationItems = [
  { path: '/', label: 'Home' },
  { path: '/team', label: 'Team' },
  { path: '/projects', label: 'Projects' },
];

export default function SiteHeader() {
  return (
    <header className="site-header">
      <div className="container header-inner">
        <Brand />

        <nav className="main-nav" aria-label="Main navigation">
          {navigationItems.map(({ path, label }) => (
            <NavLink key={path} to={path} end className="nav-link">
              {label}
            </NavLink>
          ))}
        </nav>
      </div>
    </header>
  );
}
