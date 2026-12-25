import { Link } from 'react-router-dom';

export function ProjectCard({ project }) {
  const sizeClass =
    project.layoutSize === 'wide'
      ? 'project-card--wide'
      : project.layoutSize === 'narrow'
        ? 'project-card--narrow'
        : '';

  return (
    <Link to={`/work/${project.slug}`} className={`project-card ${sizeClass}`}>
      <div className="project-card__media">
        <img src={project.cover} alt={project.title} loading="lazy" />
      </div>

      <div className="project-card__meta">
        <div className="project-card__title-group">
          <span className="project-card__index">{project.id}</span>
          <h3 className="project-card__title">{project.title}</h3>
        </div>
        <span className="project-card__cat">
          {project.categoryLabel} · {project.year}
        </span>
      </div>
    </Link>
  );
}

