import { Link } from 'react-router-dom';
import { BRAND, NAV_LINKS, SOCIAL_LINKS } from '../data/siteContent';

export function Footer() {
  return (
    <footer className="site-footer">
      <div className="container">
        <div className="site-footer__inner">
          <div>
            <p className="footer-group__label">Навигация</p>
            <div className="footer-links">
              <Link to="/">Главная</Link>
              {NAV_LINKS.map((item) => (
                <Link key={item.to} to={item.to}>
                  {item.label}
                </Link>
              ))}
            </div>
          </div>

          <div>
            <p className="footer-group__label">Соцсети</p>
            <div className="footer-links">
              {SOCIAL_LINKS.map((social) => (
                <a
                  key={social.code}
                  href={social.href}
                  target="_blank"
                  rel="noreferrer"
                >
                  {social.label}
                </a>
              ))}
            </div>
          </div>
        </div>

        <div className="site-footer__bottom">
          <span>© 2026 Студия {BRAND.name} · Все права защищены</span>
          <Link to="/admin">Панель администратора (заявки)</Link>
        </div>
      </div>
    </footer>
  );
}

