import { useEffect, useState } from 'react';
import { BookingForm } from '../components/BookingForm';
import { BRAND, SOCIAL_LINKS } from '../data/siteContent';
import { fetchInquiries } from '../utils/api';

export function ContactPage() {
  const [inquiries, setInquiries] = useState([]);
  const [showArchive, setShowArchive] = useState(false);

  const loadInquiries = async () => {
    try {
      const list = await fetchInquiries();
      setInquiries(list);
    } catch {
      // Сервер БД может быть ещё не запущен — форму всё равно показываем
    }
  };

  useEffect(() => {
    if (showArchive) loadInquiries();
  }, [showArchive]);

  return (
    <section className="section">
      <div className="container contact-layout">
        {/* Узкая левая колонка с контактами (как на референсе Morgan) */}
        <aside className="contact-sidebar">
          <span className="eyebrow">
            <span className="status-dot" />
            Контакты (04)
          </span>

          <div className="status-pill" style={{ marginTop: 40 }}>
            <span className="status-dot" />
            {BRAND.availability}
          </div>

          <div className="contact-meta-list">
            <div className="contact-meta-item">
              <p className="contact-meta-item__label">Почта</p>
              <a href={`mailto:${BRAND.email}`} className="contact-meta-item__value">
                {BRAND.email}
              </a>
            </div>
            <div className="contact-meta-item">
              <p className="contact-meta-item__label">Телефон</p>
              <p className="contact-meta-item__value">{BRAND.phone}</p>
            </div>
            <div className="contact-meta-item">
              <p className="contact-meta-item__label">Студия</p>
              <p className="contact-meta-item__value">{BRAND.studio}</p>
            </div>
            <div className="contact-meta-item">
              <p className="contact-meta-item__label">Часы работы</p>
              <p className="contact-meta-item__value">{BRAND.hours}</p>
            </div>
          </div>

          <div className="social-circles">
            {SOCIAL_LINKS.map((social) => (
              <a
                key={social.code}
                href={social.href}
                target="_blank"
                rel="noreferrer"
                className="social-circle"
                aria-label={social.label}
              >
                {social.code}
              </a>
            ))}
          </div>
        </aside>

        {/* Правая колонка: двухцветный заголовок + белая карточка формы */}
        <div className="contact-main">
          <div>
            <h1 className="display-title">
              Создадим что-то
              <span className="display-title__accent">вместе</span>
            </h1>
            <p className="lead-text" style={{ marginTop: 16, maxWidth: 520 }}>
              Расскажите о вашей идее, дате или кампании. Отвечу в течение 24 часов с
              доступными слотами и следующими шагами.
            </p>
          </div>

          <BookingForm onSuccess={() => showArchive && loadInquiries()} />

          <div>
            <button
              type="button"
              className="btn btn--secondary"
              onClick={() => setShowArchive((prev) => !prev)}
            >
              {showArchive ? 'Скрыть заявки из БД' : 'Показать сохранённые заявки из БД'}
            </button>

            {showArchive && (
              <div className="inquiries-list">
                {inquiries.length === 0 ? (
                  <p className="inquiry-item__meta">
                    Пока заявок нет (или не запущен бэкенд `npm run server`).
                  </p>
                ) : (
                  inquiries.map((item) => (
                    <article key={item.id} className="inquiry-item">
                      <div className="inquiry-item__top">
                        <span>
                          #{item.id} · {item.name} ({item.email})
                        </span>
                        <span className="eyebrow">{item.service}</span>
                      </div>
                      <p className="inquiry-item__meta">
                        Бюджет: {item.budget || 'не указан'} · {item.created_at}
                      </p>
                      {item.details && <p>{item.details}</p>}
                    </article>
                  ))
                )}
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}

