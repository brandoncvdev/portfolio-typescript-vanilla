import { createProjectCard } from '../projects/card';
import { projects } from '../projects/data';

export const projectsHTML = `
  <section class="slide" id="portfolio-projects" aria-label="Proyectos">
    <div class="page">
      <h2>Proyectos</h2>
      <div class="card-grid">
        ${projects.map(createProjectCard).join('')}
      </div>
    </div>
  </section>
`;