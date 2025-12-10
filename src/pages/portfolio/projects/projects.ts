import { Modal, ModalCarousel } from './modal';
import { projects } from './data';

export class ProjectsManager {
  private modal = new Modal();

  init() {
    document.querySelectorAll<HTMLElement>('#portfolio-projects .card')
      .forEach((card, i) => {
        card.addEventListener('click', () => {
          const p = projects[i];
          const content = this.buildModalContent(p);
          this.modal.open(content);

          // 🔥 Esperar al DOM del modal
          setTimeout(() => {
            const root = document.querySelector('.modal-media-carousel') as HTMLElement;
            if (root) {
              console.log('🎉 Inicializando Mini Carousel del Modal…');
              new ModalCarousel(root);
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
      <header class="modal-header">
        <h3>${p.name}</h3>
        ${p.tagline ? `<p class="tagline">${p.tagline}</p>` : ''}
      </header>

      <p class="modal-desc">${p.desc}</p>

      <div class="stack-list">${stack}</div>

      ${p.context ? `
        <section class="modal-section">
          <h4>Contexto</h4>
          <p>${p.context}</p>
        </section>` : ''}

      ${solution ? `
        <section class="modal-section">
          <h4>Solución</h4>
          <ul>${solution}</ul>
        </section>` : ''}

      ${results ? `
        <section class="modal-section">
          <h4>Resultados</h4>
          <ul>${results}</ul>
        </section>` : ''}

      ${
        media
          ? `
            <div class="modal-media-carousel">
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

      <div class="modal-actions">
        ${btnLive}
        ${btnRepo}
      </div>
    `;
  }

  // private buildModalContent(p: any) {
  //   const stack = p.stack.map((s: string) => `<span class="chip">${s}</span>`).join('');
  //   const solution = p.solution?.map((s: string) => `<li>${s}</li>`).join('') ?? '';
  //   const results = p.results?.map((s: string) => `<li>${s}</li>`).join('') ?? '';
  //   const media = p.media?.map((m: string) => `<img src="media/${m}" alt="${p.name}" />`).join('') ?? '';

  //   return `
  //     <header>
  //       <h3>${p.name}</h3>
  //       ${p.tagline ? `<p class="tagline">${p.tagline}</p>` : ''}
  //     </header>

  //     <p style="opacity:.9">${p.desc}</p>

  //     <div style="margin:.75rem 0; display:flex; gap:.4rem; flex-wrap:wrap">${stack}</div>

  //     ${p.context ? `<h4>Contexto</h4><p>${p.context}</p>` : ''}
  //     ${solution ? `<h4>Solución</h4><ul>${solution}</ul>` : ''}
  //     ${results ? `<h4>Resultados</h4><ul>${results}</ul>` : ''}
  //     ${media ? `<div class="gallery" style="margin-top:1rem; display:grid; gap:1rem;">${media}</div>` : ''}

  //     <div style="display:flex; gap:.5rem; margin-top:1.5rem">
  //       ${
  //         p.links?.live
  //           ? `<a class="btn" href="${p.links.live}" target="_blank">Demo</a>`
  //           : `<a class="btn" aria-disabled="true">Demo</a>`
  //       }
  //       ${
  //         p.links?.repo
  //           ? `<a class="btn ghost" href="${p.links.repo}" target="_blank">Repositorio</a>`
  //           : `<a class="btn ghost" aria-disabled="true">Repositorio</a>`
  //       }
  //     </div>
  //   `;
  // }
}