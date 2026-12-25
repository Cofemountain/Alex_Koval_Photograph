import { useState } from 'react';
import { ProjectCard } from '../components/ProjectCard';
import { PROJECT_CATEGORIES, PROJECTS } from '../data/projects';

export function WorkPage() {
  const [selectedCategory, setSelectedCategory] = useState('all');

  const filteredProjects =
    selectedCategory === 'all'
      ? PROJECTS
      : PROJECTS.filter((project) => project.category === selectedCategory);

  return (
    <section className="section">
      <div className="container">
        <div className="section-head">
          <div>
            <p className="eyebrow">Архив работ · 2024 — 2026</p>
            <h1 className="display-title" style={{ marginTop: 12 }}>
              Избранные
              <span className="display-title__accent">проекты</span>
            </h1>
          </div>

          <div className="filter-bar" role="tablist" aria-label="Фильтр по категориям">
            {PROJECT_CATEGORIES.map((category) => {
              const count =
                category.id === 'all'
                  ? PROJECTS.length
                  : PROJECTS.filter((p) => p.category === category.id).length;

              return (
                <button
                  key={category.id}
                  type="button"
                  onClick={() => setSelectedCategory(category.id)}
                  className={`filter-pill ${
                    selectedCategory === category.id ? 'filter-pill--active' : ''
                  }`}
                >
                  {category.label} ({count})
                </button>
              );
            })}
          </div>
        </div>

        <div className="projects-grid">
          {filteredProjects.map((project) => (
            <ProjectCard key={project.id} project={project} />
          ))}
        </div>
      </div>
    </section>
  );
}

