import { useState } from 'react';
import { Link } from 'react-router-dom';
import { FAQ_ITEMS, PROCESS_STEPS, SERVICES } from '../data/services';

export function ServicesPage() {
  const [openFaqIndex, setOpenFaqIndex] = useState(0);

  return (
    <>
      <section className="section">
        <div className="container">
          <div className="section-head">
            <div style={{ maxWidth: 680 }}>
              <p className="eyebrow">Услуги и стоимость</p>
              <h1 className="display-title" style={{ marginTop: 12 }}>
                Индивидуальные съёмки
                <span className="display-title__accent">для брендов и людей</span>
              </h1>
              <p className="lead-text" style={{ marginTop: 16 }}>
                Прозрачные условия, понятные права использования и полный цикл продакшна
                от мудборда до готового архива.
              </p>
            </div>
            <Link to="/contact" className="btn btn--primary">
              Обсудить проект ↗
            </Link>
          </div>

          <div className="editorial-list">
            {SERVICES.map((service) => (
              <div key={service.number} className="service-row">
                <span className="service-row__num">{service.number}</span>
                <h2 className="service-row__title">{service.title}</h2>
                <p className="service-row__desc">{service.description}</p>
                <span className="service-row__rate">{service.rate}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section section--surface">
        <div className="container">
          <div className="section-head">
            <div>
              <p className="eyebrow">Как проходит работа</p>
              <h2 className="section-title">Четыре шага от брифа до архива</h2>
            </div>
          </div>

          <div className="cards-grid-4">
            {PROCESS_STEPS.map((item) => (
              <article key={item.step} className="info-card">
                <div>
                  <p className="eyebrow">{item.step}</p>
                  <h3 className="info-card__title" style={{ marginTop: 10 }}>
                    {item.title}
                  </h3>
                </div>
                <p style={{ color: 'var(--color-text-secondary)' }}>{item.description}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="section-head">
            <div>
              <p className="eyebrow">Частые вопросы</p>
              <h2 className="section-title">Что важно знать до съёмки</h2>
            </div>
          </div>

          <div className="editorial-list">
            {FAQ_ITEMS.map((item, index) => {
              const isOpen = openFaqIndex === index;
              return (
                <div key={item.question} className="faq-item">
                  <button
                    type="button"
                    className="faq-item__trigger"
                    onClick={() => setOpenFaqIndex(isOpen ? -1 : index)}
                    aria-expanded={isOpen}
                  >
                    <span className="faq-item__question">{item.question}</span>
                    <span className="faq-item__icon">{isOpen ? '−' : '+'}</span>
                  </button>
                  {isOpen && <p className="faq-item__answer">{item.answer}</p>}
                </div>
              );
            })}
          </div>
        </div>
      </section>
    </>
  );
}

