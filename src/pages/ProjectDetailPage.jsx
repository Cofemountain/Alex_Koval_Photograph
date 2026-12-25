import { Link, useParams } from 'react-router-dom';
import { getNextProject, getProjectBySlug } from '../data/projects';

export function ProjectDetailPage() {
  const { slug } = useParams();
  const project = getProjectBySlug(slug);

  if (!project) {
    return (
      <section className="section">
        <div className="container">
          <h1 className="section-title">Проект не найден</h1>
          <Link to="/work" className="btn btn--primary" style={{ marginTop: 24 }}>
            Вернуться к работам
          </Link>
        </div>
      </section>
    );
  }

  const nextProject = getNextProject(project.slug);

  return (
    <>
      <section className="section">
        <div className="container" style={{ display: 'flex', flexDirection: 'column', gap: 28 }}>
          <Link to="/work" className="eyebrow">
            ← Назад ко всем работам
          </Link>

          <h1 className="display-title">
            {project.title}
            <span className="display-title__accent">{project.categoryLabel}</span>
          </h1>

          <div className="project-meta-bar">
            <div>
              <p className="contact-meta-item__label">Клиент</p>
              <p className="contact-meta-item__value">{project.client}</p>
            </div>
            <div>
              <p className="contact-meta-item__label">Категория</p>
              <p className="contact-meta-item__value">{project.categoryLabel}</p>
            </div>
            <div>
              <p className="contact-meta-item__label">Локация</p>
              <p className="contact-meta-item__value">{project.location}</p>
            </div>
            <div>
              <p className="contact-meta-item__label">Год</p>
              <p className="contact-meta-item__value">{project.year}</p>
            </div>
            <div>
              <p className="contact-meta-item__label">Формат</p>
              <p className="contact-meta-item__value">{project.format}</p>
            </div>
          </div>

          <img src={project.cover} alt={project.title} className="project-hero-image" />

          <div className="project-story">
            <div>
              <p className="eyebrow">Задача проекта</p>
              <h2 className="section-title" style={{ marginTop: 10, fontSize: 32 }}>
                {project.summary}
              </h2>
            </div>

            <div style={{ display: 'flex', flexDirection: 'column', gap: 18 }}>
              {project.story.map((paragraph, index) => (
                <p key={index} className="lead-text">
                  {paragraph}
                </p>
              ))}
            </div>
          </div>

          <div className="project-gallery">
            {project.gallery.map((imageUrl, index) => (
              <img
                key={imageUrl}
                src={imageUrl}
                alt={`${project.title} — кадр ${index + 2}`}
                loading="lazy"
              />
            ))}
          </div>
        </div>
      </section>

      <section className="section section--surface">
        <div className="container section-head" style={{ marginBottom: 0 }}>
          <div>
            <p className="eyebrow">Следующий проект</p>
            <h2 className="section-title" style={{ marginTop: 8 }}>
              {nextProject.id}. {nextProject.title}
            </h2>
          </div>
          <Link to={`/work/${nextProject.slug}`} className="btn btn--primary">
            Смотреть кейс ↗
          </Link>
        </div>
      </section>
    </>
  );
}

