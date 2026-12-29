import { createProjectCard } from '../projects/card';
import { projects } from '../projects/data';

export const projectsHTML = `
  <section class="slide" id="portfolio-projects" aria-label="Proyectos">
    <div class="projects">
      <header class="projects__header">
        <span class="projects__badge">Proyectos</span>
        <h2 class="projects__title">Lo que he construido</h2>
      </header>
      <div class="card-grid">
        ${projects.map(createProjectCard).join('')}
      </div>
    </div>
  </section>
`;