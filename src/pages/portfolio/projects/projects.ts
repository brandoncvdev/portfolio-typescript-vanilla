import { Modal, ModalCarousel } from './modal';
import { projects } from './data';
import { trackService } from "../../../core/services/track.service";

export interface Project {
  name: string;
  tagline?: string;
  stack: string[];
  role?: string;
  desc: string;
  context?: string;
  solution?: string[];
  results?: string[];
  media?: string[];
  links?: {
    live?: string;
    repo?: string;
  };
  status?: string;
}

export class ProjectsManager {
  private modal = new Modal();

  init() {
    document.querySelectorAll<HTMLElement>('#portfolio-projects .card')
      .forEach((card, i) => {
        card.addEventListener('click', () => {
          const p = projects[i];
          this.modal.open(this.buildModalContent(p));

          trackService.track('open', {
            category: 'portfolio',
            section: 'projects',
            element: 'project_modal',
            label: p.name
          });

          setTimeout(() => {
            document
              .querySelectorAll<HTMLAnchorElement>('.modal-actions a[href][target="_blank"]')
              .forEach((link) => {
                link.addEventListener('click', () => {
                  const isRepo = link.textContent?.toLowerCase().includes('repos');
                  trackService.track('click', {
                    category: 'portfolio',
                    section: 'projects',
                    element: isRepo ? 'project_repo' : 'project_demo',
                    label: p.name
                  });
                });
              });

            const carousel = document.querySelector<HTMLElement>('.modal-carousel');
            if (carousel) new ModalCarousel(carousel, p.name);
          }, 0);
        });
      });
  }

  private buildModalContent(p: Project): string {
    const stack = p.stack
      .map(s => `<span class="chip">${s}</span>`)
      .join('');

    const solution = p.solution
      ?.map(s => `<li>${s}</li>`)
      .join('') ?? '';

    const results = p.results
      ?.map(s => `<li>${s}</li>`)
      .join('') ?? '';

    // Sin enlace no se muestra el botón: un botón deshabilitado se lee como "roto".
    const btnLive = p.links?.live
      ? `<a class="btn btn--primary" href="${p.links.live}" target="_blank">Demo</a>`
      : '';

    const btnRepo = p.links?.repo
      ? `<a class="btn btn--secondary" href="${p.links.repo}" target="_blank">Repositorio</a>`
      : '';

    const media = p.media?.map(m => m.endsWith('.mp4')
      ? `
        <div class="modal-carousel__item modal-carousel__item--video">
          <video controls controlslist="nofullscreen" playsinline preload="metadata" poster="${m.replace(/\.mp4$/, '.jpg')}" src="${m}"></video>
          <button class="modal-carousel__play" type="button" aria-label="Reproducir video">▶</button>
        </div>
      `
      : `
        <div class="modal-carousel__item">
          <img src="${m}" alt="${p.name}" />
        </div>
      `
    ).join('') ?? '';

    return `
      <header class="modal-header">
        <h3 class="modal-header__title">${p.name}</h3>
        ${p.tagline ? `<p class="modal-header__tagline">${p.tagline}</p>` : ''}
      </header>

      <p class="modal-desc">${p.desc}</p>

      <div class="modal-stack">${stack}</div>

      ${p.context ? `
        <section class="modal-section">
          <h4 class="modal-section__title">Contexto</h4>
          <p>${p.context}</p>
        </section>
      ` : ''}

      ${solution ? `
        <section class="modal-section">
          <h4 class="modal-section__title">Solución</h4>
          <ul class="modal-section__list">${solution}</ul>
        </section>
      ` : ''}

      ${results ? `
        <section class="modal-section">
          <h4 class="modal-section__title">Resultados</h4>
          <ul class="modal-section__list">${results}</ul>
        </section>
      ` : ''}

      ${media ? `
        <div class="modal-carousel">
          <div class="modal-carousel__track">${media}</div>
          <button class="modal-carousel__btn modal-carousel__btn--prev" type="button" aria-label="Anterior">‹</button>
          <button class="modal-carousel__btn modal-carousel__btn--next" type="button" aria-label="Siguiente">›</button>
          <button class="modal-carousel__fullscreen" type="button" aria-label="Ver en pantalla completa">⛶</button>
        </div>
      ` : ''}

      ${btnLive || btnRepo ? `
        <div class="modal-actions">
          ${btnLive}
          ${btnRepo}
        </div>
      ` : ''}
    `;
  }
}
