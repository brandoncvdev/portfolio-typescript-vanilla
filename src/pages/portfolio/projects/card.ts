import { Project } from "./projects";

const renderTags = (stack: string[]): string =>
  stack.map(s => `<span class="chip">${s}</span>`).join('');

export const createProjectCard = (p: Project): string => `
  <article class="card" data-name="${p.name}">
    <h3 class="card__title">${p.name}</h3>
    ${p.tagline ? `<p class="card__tagline">${p.tagline}</p>` : ''}
    <p class="card__desc">${p.desc}</p>
    <div class="card__tags">${renderTags(p.stack)}</div>
    <div class="card__meta">
      ${p.role   ? `<p class="card__role">${p.role}</p>`     : ''}
      ${p.status ? `<span class="card__status">${p.status}</span>` : ''}
    </div>
    <span class="card__more" aria-hidden="true">${p.media?.length ? 'Ver detalles y capturas →' : 'Ver detalles →'}</span>
  </article>
`;