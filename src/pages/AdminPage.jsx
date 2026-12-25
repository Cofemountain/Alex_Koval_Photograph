import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { deleteInquiry, fetchInquiries } from '../utils/api';

export function AdminPage() {
  const [inquiries, setInquiries] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [errorMessage, setErrorMessage] = useState('');

  const loadInquiries = async () => {
    setIsLoading(true);
    setErrorMessage('');
    try {
      const rows = await fetchInquiries();
      setInquiries(rows);
    } catch (error) {
      setErrorMessage(error.message);
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    loadInquiries();
  }, []);

  const handleDelete = async (id) => {
    try {
      await deleteInquiry(id);
      setInquiries((prev) => prev.filter((item) => item.id !== id));
    } catch (error) {
      setErrorMessage(error.message);
    }
  };

  return (
    <section className="section">
      <div className="container">
        <div className="section-head">
          <div>
            <p className="eyebrow">Панель администратора · SQLite</p>
            <h1 className="display-title" style={{ marginTop: 10 }}>
              Входящие
              <span className="display-title__accent">заявки ({inquiries.length})</span>
            </h1>
          </div>

          <div className="hero__actions">
            <button type="button" className="btn btn--secondary" onClick={loadInquiries}>
              Обновить список
            </button>
            <Link to="/contact" className="btn btn--primary">
              + Новая заявка
            </Link>
          </div>
        </div>

        {errorMessage && <div className="form-alert form-alert--error">{errorMessage}</div>}

        {isLoading ? (
          <p className="lead-text">Загрузка заявок из базы данных...</p>
        ) : inquiries.length === 0 ? (
          <div className="info-card">
            <p className="lead-text">
              В базе пока нет заявок. Отправьте тестовую заявку на странице «Контакты».
            </p>
          </div>
        ) : (
          <div className="inquiries-list">
            {inquiries.map((item) => (
              <article key={item.id} className="inquiry-item">
                <div className="inquiry-item__top">
                  <span>
                    #{item.id} · {item.name} —{' '}
                    <a href={`mailto:${item.email}`} style={{ color: 'var(--color-accent)' }}>
                      {item.email}
                    </a>
                  </span>
                  <span className="eyebrow">{item.service}</span>
                </div>

                <p className="inquiry-item__meta">
                  Бюджет: {item.budget || 'не указан'} · Дата: {item.created_at}
                </p>

                {item.details && <p>{item.details}</p>}

                <div style={{ marginTop: 8 }}>
                  <button
                    type="button"
                    className="filter-pill"
                    onClick={() => handleDelete(item.id)}
                  >
                    Удалить заявку
                  </button>
                </div>
              </article>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}

