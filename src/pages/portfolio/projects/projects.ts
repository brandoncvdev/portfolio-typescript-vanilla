import { Modal, ModalCarousel } from './modal';
import { projects } from './data';
import { trackService } from "../../../core/services/track.service";

export class ProjectsManager {
  private modal = new Modal();

  init() {
    document.querySelectorAll<HTMLElement>('#portfolio-projects .card')
      .forEach((card, i) => {
        card.addEventListener('click', () => {
          const p = projects[i];
          console.log(p);
          
          const content = this.buildModalContent(p);
          this.modal.open(content);

          trackService.track('open', {
            category: 'portfolio',
            section: 'projects',
            element: 'project_modal',
            label: p.name
          });

          setTimeout(() => {
            const demo = document.querySelector('.modal-actions a[href][target="_blank"]');
            demo?.addEventListener('click', (e) => {
              const isRepo = (e.target as HTMLElement).textContent?.toLowerCase().includes('repos');

              trackService.track('click', {
                category: 'portfolio',
                section: 'projects',
                element: isRepo ? 'project_repo' : 'project_demo',
                label: p.name
              });
            });
          }, 0);

          setTimeout(() => {
            const root = document.querySelector('.modal-media-carousel') as HTMLElement;
            if (root) {
              console.log('🎉 Inicializando Mini Carousel del Modal…');
              new ModalCarousel(root, p.name);
            }
          }, 0);
        });
      });
  }

  private buildModalContent(p: any) {
    const stack = p.stack.map((s: string) => `<span class="chip">${s}</span>`).join('');
    const solution = p.solution?.map((s: string) => `<li>${s}</li>`).join('') ?? '';
    const results = p.results?.map((s: string) => `<li>${s}</li>`).join('') ?? '';
    const media = p.media?.map((m: string) => `<img src="media/${m}" alt="${p.name} - media" />`).join('') ?? '';

    const btnLive = p.links?.live
      ? `<a class="btn" href="${p.links.live}" target="_blank">Demo</a>`
      : `<a class="btn is-disabled" aria-disabled="true" tabindex="-1">Demo</a>`;

    const btnRepo = p.links?.repo
      ? `<a class="btn" href="${p.links.repo}" target="_blank">Repositorio</a>`
      : `<a class="btn is-disabled" aria-disabled="true" tabindex="-1">Repositorio</a>`;

    return `
      <header class="modal-header px-2rem pt-2rem">
        <h3>${p.name}</h3>
        ${p.tagline ? `<p class="tagline">${p.tagline}</p>` : ''}
      </header>

      <p class="modal-desc px-2rem">${p.desc}</p>

      <div class="stack-list px-2rem">${stack}</div>

      ${p.context ? `
        <section class="modal-section px-2rem">
          <h4>Contexto</h4>
          <p>${p.context}</p>
        </section>` : ''}

      ${solution ? `
        <section class="modal-section px-2rem">
          <h4>Solución</h4>
          <ul>${solution}</ul>
        </section>` : ''}

      ${results ? `
        <section class="modal-section px-2rem">
          <h4>Resultados</h4>
          <ul>${results}</ul>
        </section>` : ''}

      ${
        media
          ? `
            <div class="modal-media-carousel px-2rem">
              <div class="carousel-track">
                ${p.media.map((m: any) => `
                  <div class="carousel-item">
                    ${m.endsWith('.mp4') 
                      ? `<video controls src="${m}"></video>`
                      : `<img src="${m}" alt="${p.name}" />`
                    }
                  </div>
                `).join('')}
              </div>

              <button class="carousel-btn prev">‹</button>
              <button class="carousel-btn next">›</button>
            </div>
          `
          : ''
      }

      <div class="modal-actions px-2rem pb-2rem">
        ${btnLive}
        ${btnRepo}
      </div>
    `;
  }
}