import { Link } from 'react-router-dom';
import { APPROACH_PILLARS, EXHIBITIONS } from '../data/services';
import { BRAND } from '../data/siteContent';

export function AboutPage() {
  return (
    <>
      <section className="section">
        <div className="container about-split">
          <div className="about-body">
            <span className="eyebrow">Об авторе</span>
            <h1 className="display-title">
              Свет, сдержанность
              <span className="display-title__accent">и честный портрет</span>
            </h1>
            <p className="lead-text">
              Я — {BRAND.name}, вымышленный редакционный и коммерческий фотограф.
              Работаю с брендами, дизайнерами и изданиями, сочетая неторопливость
              среднего формата с современной цифровой обработкой.
            </p>
            <p style={{ color: 'var(--color-text-secondary)' }}>
              До основания студии я четыре года ассистировал архитектурным и
              fashion-фотографам. Сегодня я снимаю для независимых марок и основателей,
              которым важна эстетика вне мимолётных трендов.
            </p>
            <Link to="/contact" className="btn btn--primary">
              Заказать съёмку ↗
            </Link>
          </div>

          <div className="about-portrait">
            <img src={BRAND.portrait} alt={BRAND.name} />
            <span className="about-portrait__caption">
              {BRAND.name} · Свет из окна студии
            </span>
          </div>
        </div>
      </section>

      <section className="section section--surface">
        <div className="container">
          <div className="section-head">
            <div>
              <p className="eyebrow">Выставки и публикации</p>
              <h2 className="section-title">Признание и пресса</h2>
            </div>
          </div>

          <div className="editorial-list">
            {EXHIBITIONS.map((item) => (
              <div key={item.year} className="service-row">
                <span className="service-row__num">{item.year}</span>
                <h3 className="service-row__title" style={{ gridColumn: 'span 2' }}>
                  {item.title}
                </h3>
                <span className="service-row__rate">{item.place}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="section-head">
            <div>
              <p className="eyebrow">Подход к работе</p>
              <h2 className="section-title">Три принципа студии</h2>
            </div>
          </div>

          <div className="cards-grid-3">
            {APPROACH_PILLARS.map((pillar) => (
              <article key={pillar.number} className="info-card">
                <div>
                  <p className="eyebrow">{pillar.number}</p>
                  <h3 className="info-card__title" style={{ marginTop: 10 }}>
                    {pillar.title}
                  </h3>
                </div>
                <p style={{ color: 'var(--color-text-secondary)' }}>{pillar.description}</p>
              </article>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}

