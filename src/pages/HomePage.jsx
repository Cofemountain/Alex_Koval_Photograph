import { Link } from 'react-router-dom';
import { BookingForm } from '../components/BookingForm';
import { ProjectCard } from '../components/ProjectCard';
import { PROJECTS } from '../data/projects';
import { SERVICES, TESTIMONIALS } from '../data/services';
import { BRAND, TRUSTED_BRANDS } from '../data/siteContent';

const FEATURED_PROJECTS = PROJECTS.filter((project) => project.featured);

export function HomePage() {
  return (
    <>
      {/* Hero */}
      <section className="hero">
        <div className="container hero__stack">
          <span className="eyebrow">
            <span className="status-dot" />
            {BRAND.studio} · Съёмки в 2027
          </span>

          <h1 className="display-title">
            Вневременные портреты
            <span className="display-title__accent">и истории для брендов</span>
          </h1>

          <div className="hero__bottom">
            <div className="hero__copy">
              <p className="lead-text">
                Независимый портретный, fashion и коммерческий фотограф. Спокойные,
                тактильные кадры с естественным светом и эстетикой среднего формата.
              </p>

              <div className="hero__actions">
                <Link to="/contact" className="btn btn--primary">
                  Заказать съёмку ↗
                </Link>
                <Link to="/work" className="btn btn--secondary">
                  Смотреть работы
                </Link>
              </div>
            </div>

            <div className="metrics">
              <div>
                <p className="metric__value">08+</p>
                <p className="metric__label">Лет опыта</p>
              </div>
              <div>
                <p className="metric__value">140+</p>
                <p className="metric__label">Кампаний</p>
              </div>
              <div>
                <p className="metric__value">12</p>
                <p className="metric__label">Стран</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Избранные работы */}
      <section className="section">
        <div className="container">
          <div className="section-head">
            <div>
              <p className="eyebrow">Избранные работы · 2025 — 2026</p>
              <h2 className="section-title">Избранные съёмки и серии</h2>
            </div>
            <Link to="/work" className="btn btn--secondary">
              Весь архив ({PROJECTS.length}) →
            </Link>
          </div>

          <div className="projects-grid">
            {FEATURED_PROJECTS.map((project) => (
              <ProjectCard key={project.id} project={project} />
            ))}
          </div>
        </div>
      </section>

      {/* Обо мне */}
      <section className="section section--surface">
        <div className="container">
          <div className="about-split">
            <div className="about-portrait">
              <img src={BRAND.portrait} alt={BRAND.name} loading="lazy" />
              <span className="about-portrait__caption">
                {BRAND.name} · Средний формат
              </span>
            </div>

            <div className="about-body">
              <span className="eyebrow">Обо мне</span>
              <h2 className="section-title">
                Спокойная режиссура, честный свет и кадры вне времени.
              </h2>
              <p className="lead-text">
                Я — {BRAND.name}, вымышленный редакционный и коммерческий фотограф.
                Сотрудничаю с независимыми модными домами, керамическими мастерскими и
                основателями брендов, создавая сдержанный и тёплый визуальный язык.
              </p>
              <Link to="/about" className="btn btn--secondary">
                Подробнее обо мне →
              </Link>
            </div>
          </div>

          <div className="brands-strip">
            <span className="eyebrow">Публикации и клиенты</span>
            <div className="brands-strip__list">
              {TRUSTED_BRANDS.map((name) => (
                <span key={name}>{name}</span>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Услуги */}
      <section className="section">
        <div className="container">
          <div className="section-head">
            <div>
              <p className="eyebrow">Услуги и форматы</p>
              <h2 className="section-title">Форматы сотрудничества</h2>
            </div>
            <Link to="/services" className="btn btn--secondary">
              Процесс и FAQ →
            </Link>
          </div>

          <div className="editorial-list">
            {SERVICES.map((service) => (
              <div key={service.number} className="service-row">
                <span className="service-row__num">{service.number}</span>
                <h3 className="service-row__title">{service.title}</h3>
                <p className="service-row__desc">{service.description}</p>
                <span className="service-row__rate">{service.rate}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Отзывы */}
      <section className="section section--surface">
        <div className="container">
          <div className="section-head">
            <div>
              <p className="eyebrow">Отзывы клиентов</p>
              <h2 className="section-title">Что говорят о работе</h2>
            </div>
          </div>

          <div className="cards-grid-3">
            {TESTIMONIALS.map((item) => (
              <article key={item.author} className="info-card">
                <p>{item.quote}</p>
                <div>
                  <p className="info-card__author">{item.author}</p>
                  <p className="info-card__role">{item.role}</p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Секция заявки «Создадим что-то вместе» */}
      <section className="section">
        <div className="container contact-layout">
          <div className="contact-sidebar">
            <span className="eyebrow">
              <span className="status-dot" />
              Заявка на съёмку
            </span>
            <img
              src={BRAND.studioPhoto}
              alt="Съёмочный процесс в студии"
              style={{ borderRadius: 'var(--radius-sm)', aspectRatio: '16 / 11', objectFit: 'cover' }}
              loading="lazy"
            />
            <div className="contact-meta-list">
              <div className="contact-meta-item">
                <p className="contact-meta-item__label">Почта</p>
                <p className="contact-meta-item__value">{BRAND.email}</p>
              </div>
              <div className="contact-meta-item">
                <p className="contact-meta-item__label">Студия</p>
                <p className="contact-meta-item__value">{BRAND.studio}</p>
              </div>
            </div>
          </div>

          <div className="contact-main">
            <div>
              <h2 className="display-title">
                Создадим что-то
                <span className="display-title__accent">вместе</span>
              </h2>
              <p className="lead-text" style={{ marginTop: 16, maxWidth: 520 }}>
                Расскажите о вашей идее, дате или кампании. Заявка сразу попадёт в базу
                студии — отвечу в течение 24 часов.
              </p>
            </div>
            <BookingForm />
          </div>
        </div>
      </section>
    </>
  );
}

