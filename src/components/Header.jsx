import { useEffect, useState } from 'react';
import { Link, NavLink } from 'react-router-dom';
import { BRAND, NAV_LINKS } from '../data/siteContent';

function formatMoscowTime(date) {
  return (
    new Intl.DateTimeFormat('ru-RU', {
      hour: '2-digit',
      minute: '2-digit',
      timeZone: 'Europe/Moscow',
    }).format(date) + ' МСК'
  );
}

export function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [moscowTime, setMoscowTime] = useState(() => formatMoscowTime(new Date()));

  useEffect(() => {
    const timer = setInterval(() => setMoscowTime(formatMoscowTime(new Date())), 30_000);
    return () => clearInterval(timer);
  }, []);

  const closeMenu = () => setIsMenuOpen(false);

  return (
    <header className="site-header">
      <div className="container site-header__inner">
        <Link to="/" className="brand" onClick={closeMenu}>
          <img src={BRAND.avatar} alt={BRAND.name} className="brand__avatar" />
          <span className="brand__name">{BRAND.name}</span>
        </Link>

        <nav className="nav-links" aria-label="Основная навигация">
          {NAV_LINKS.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              className={({ isActive }) =>
                isActive ? 'nav-link nav-link--active' : 'nav-link'
              }
            >
              {item.label}
            </NavLink>
          ))}
        </nav>

        <div className="header-actions">
          <span className="header-time">{moscowTime}</span>
          <Link to="/contact" className="btn btn--primary">
            Заказать съёмку ↗
          </Link>
          <button
            type="button"
            className="menu-toggle"
            onClick={() => setIsMenuOpen((prev) => !prev)}
            aria-expanded={isMenuOpen}
          >
            {isMenuOpen ? 'Закрыть' : 'Меню'}
          </button>
        </div>
      </div>

      {isMenuOpen && (
        <nav className="mobile-menu" aria-label="Мобильное меню">
          {NAV_LINKS.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              onClick={closeMenu}
              className={({ isActive }) =>
                isActive ? 'nav-link nav-link--active' : 'nav-link'
              }
            >
              {item.label}
            </NavLink>
          ))}
          <Link to="/contact" className="btn btn--primary" onClick={closeMenu}>
            Заказать съёмку ↗
          </Link>
        </nav>
      )}
    </header>
  );
}

