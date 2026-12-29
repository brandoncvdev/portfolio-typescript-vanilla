import { animate } from '@motionone/dom';
import { trackService } from "../../../core/services/track.service";

interface FullscreenFix extends HTMLElement {
  webkitRequestFullscreen?: () => void;
  msRequestFullscreen?: () => void;
}

interface FullscreenDoc extends Document {
  webkitFullscreenElement?: Element | null;
  webkitExitFullscreen?: () => void;
}

// iOS Safari solo permite pantalla completa sobre el <video>, no sobre un contenedor.
interface IOSVideo extends HTMLVideoElement {
  webkitEnterFullscreen?: () => void;
}

export class Modal {
  private backdrop: HTMLElement;

  constructor() {
    // Crear (o reusar) el backdrop global
    let existing = document.querySelector<HTMLElement>('.modal-backdrop');
    if (existing) {
      this.backdrop = existing;
    } else {
      this.backdrop = document.createElement('div');
      this.backdrop.className = 'modal-backdrop';
      document.body.appendChild(this.backdrop);
    }

    // Cerrar al hacer click fuera del modal
    this.backdrop.addEventListener('click', (e) => {
      if (e.target === this.backdrop) this.close();
    });

    // Escape cierra el modal (si no se está en pantalla completa, que ya usa Escape para salir)
    document.addEventListener('keydown', (e) => {
      if (e.key !== 'Escape' || document.fullscreenElement) return;
      if (this.backdrop.classList.contains('active')) this.close();
    });
  }

  open(content: string) {
    this.backdrop.innerHTML = `
      <div class="modal active" role="dialog" aria-modal="true">
        <button class="close" type="button" aria-label="Cerrar">&times;</button>
        ${content}
      </div>
    `;
    this.backdrop.classList.add('active');

    // El botón vive en el header fijo para que siga visible al hacer scroll
    const closeBtn = this.backdrop.querySelector<HTMLButtonElement>('.close');
    const header = this.backdrop.querySelector<HTMLElement>('.modal-header');
    if (closeBtn && header) {
      header.classList.add('modal-header--with-close');
      header.appendChild(closeBtn);
    }
    closeBtn?.addEventListener('click', () => this.close());
    closeBtn?.focus();

    // animación de entrada
    const modal = this.backdrop.querySelector('.modal');
    if (modal) {
      animate(modal, { opacity: [0, 1], transform: ['scale(0.95)', 'scale(1)'] }, { duration: 0.25 });
    }
  }

  close() {
    const modal = this.backdrop.querySelector('.modal');
    if (!modal) return;

    modal.querySelectorAll('video').forEach((v) => v.pause());

    // animación de salida
    animate(modal, { opacity: [1, 0], transform: ['scale(1)', 'scale(0.95)'] }, { duration: 0.2 })
      .finished.then(() => {
        this.backdrop.classList.remove('active');
        this.backdrop.innerHTML = '';
      });
  }
}

export class ModalCarousel {
  private track: HTMLElement;
  private items: HTMLElement[];
  private index = 0;

  constructor(root: HTMLElement, project: string) {
    this.track = root.querySelector('.modal-carousel__track') as HTMLElement;
    this.items = Array.from(root.querySelectorAll('.modal-carousel__item'));

    root.querySelector('.modal-carousel__btn--prev')?.addEventListener('click', () => {
      this.prev();
      this.trackNav('prev', project);
    });
    root.querySelector('.modal-carousel__btn--next')?.addEventListener('click', () => {
      this.next()
      this.trackNav('next', project);
    });

    this.enableZoomAndFullscreen(root, project);
    this.enableVideoControls(root, project);
    // El foco en un botón puede desplazar el contenedor aunque tenga overflow hidden;
    // la posición la controla solo el transform del track.
    root.addEventListener('scroll', () => { root.scrollLeft = 0; });
    this.update();
    this.enableDrag(root);
  }

  private enableVideoControls(root: HTMLElement, project: string) {
    root.querySelectorAll<HTMLElement>('.modal-carousel__item--video').forEach((item) => {
      const video = item.querySelector('video');
      const btn = item.querySelector<HTMLButtonElement>('.modal-carousel__play');
      if (!video || !btn) return;

      const sync = () => {
        const playing = !video.paused && !video.ended;
        item.classList.toggle('is-playing', playing);
        btn.textContent = playing ? '❚❚' : '▶';
        btn.setAttribute('aria-label', playing ? 'Pausar video' : 'Reproducir video');
      };

      btn.addEventListener('mousedown', (e) => e.stopPropagation());
      btn.addEventListener('click', (e) => {
        e.stopPropagation();
        if (video.paused || video.ended) {
          video.play();
          trackService.track('click', {
            category: 'portfolio',
            section: 'projects',
            element: 'project_video_play',
            label: project
          });
        } else {
          video.pause();
        }
      });

      video.addEventListener('play', sync);
      video.addEventListener('pause', sync);
      video.addEventListener('ended', sync);
      sync();
    });
  }

  private enableZoomAndFullscreen(root: HTMLElement, project: string) {
    const mediaEls = Array.from(
      root.querySelectorAll<HTMLElement>('.modal-carousel__item img, .modal-carousel__item video')
    );
    if (!mediaEls.length) return;

    let zoom = 1;
    let isFullscreen = false;
    let startX = 0, startY = 0;
    let lastX = 0, lastY = 0;
    let activeMediaEl: HTMLElement | null = null;

    const getCurrentMediaEl = (): HTMLElement | null => {
      const currentItem = this.items[this.index];
      if (!currentItem) return null;
      return currentItem.querySelector<HTMLElement>('img, video');
    };

    const resolveActiveMediaEl = (): HTMLElement | null => {
      return activeMediaEl ?? getCurrentMediaEl();
    };

    const applyTransform = () => {
      const mediaEl = resolveActiveMediaEl();
      if (!mediaEl) return;
      mediaEl.style.transform = `scale(${zoom}) translate(${lastX}px, ${lastY}px)`;
    };

    const resetTransform = () => {
      zoom = 1;
      lastX = 0;
      lastY = 0;
      mediaEls.forEach((el) => {
        el.style.transform = 'scale(1) translate(0, 0)';
      });
    };

    const fsBtn = root.querySelector<HTMLButtonElement>('.modal-carousel__fullscreen');

    const open = (mediaEl: HTMLElement | null) => {
      activeMediaEl = mediaEl;
      if (isFullscreen) return;
      this.enterFullscreen(root, getCurrentMediaEl());
      trackService.track('open', {
        category: 'portfolio',
        section: 'projects',
        element: 'project_media_viewer',
        label: project
      });
    };

    // 1️⃣ Botón explícito para entrar y salir de pantalla completa
    fsBtn?.addEventListener('mousedown', (e) => e.stopPropagation());
    fsBtn?.addEventListener('click', (e) => {
      e.stopPropagation();
      if (isFullscreen) this.exitFullscreen();
      else open(getCurrentMediaEl());
    });

    // Click en una imagen también abre la pantalla completa (los videos usan su botón de play)
    mediaEls
      .filter((el) => el.tagName === 'IMG')
      .forEach((mediaEl) => mediaEl.addEventListener('click', () => open(mediaEl)));

    // 2️⃣ Doble click → zoom toggle
    mediaEls.forEach((mediaEl) => {
      mediaEl.addEventListener('dblclick', (e) => {
        e.preventDefault();
        activeMediaEl = mediaEl;

        zoom = zoom === 1 ? 2 : 1;
        applyTransform();
      });
    });

    // 3️⃣ Scroll wheel → zoom
    root.addEventListener('wheel', (e: WheelEvent) => {
      if (!isFullscreen) return;

      e.preventDefault();

      zoom += e.deltaY < 0 ? 0.25 : -0.25;
      zoom = Math.max(1, Math.min(3, zoom));

      applyTransform();
    });

    // 4️⃣ Drag to move image when zoomed
    mediaEls.forEach((mediaEl) => {
      mediaEl.addEventListener('mousedown', (e) => {
        activeMediaEl = mediaEl;
        if (zoom === 1) return;

        startX = e.clientX - lastX;
        startY = e.clientY - lastY;

        const move = (ev: MouseEvent) => {
          lastX = ev.clientX - startX;
          lastY = ev.clientY - startY;
          applyTransform();
        };

        const stop = () => {
          window.removeEventListener('mousemove', move);
          window.removeEventListener('mouseup', stop);
        };

        window.addEventListener('mousemove', move);
        window.addEventListener('mouseup', stop);
      });
    });

    // 5️⃣ Estado del botón y reset al entrar/salir de fullscreen (también con Escape)
    const onChange = () => {
      const doc = document as FullscreenDoc;
      isFullscreen = (doc.fullscreenElement ?? doc.webkitFullscreenElement) === root;
      root.classList.toggle('is-fullscreen', isFullscreen);
      if (fsBtn) {
        fsBtn.textContent = isFullscreen ? '✕ Salir' : '⛶';
        fsBtn.setAttribute('aria-label', isFullscreen ? 'Salir de pantalla completa' : 'Ver en pantalla completa');
      }
      if (!isFullscreen) {
        activeMediaEl = null;
        resetTransform();
      }
    };
    root.addEventListener('fullscreenchange', onChange);
    root.addEventListener('webkitfullscreenchange', onChange);
  }

  private enterFullscreen(root: HTMLElement, current: HTMLElement | null) {
    const el = root as FullscreenFix;

    if (el.requestFullscreen) el.requestFullscreen();
    else if (el.webkitRequestFullscreen) el.webkitRequestFullscreen();
    else if (el.msRequestFullscreen) el.msRequestFullscreen();
    else if (current instanceof HTMLVideoElement) (current as IOSVideo).webkitEnterFullscreen?.();
  }

  private exitFullscreen() {
    const doc = document as FullscreenDoc;
    if (doc.exitFullscreen) doc.exitFullscreen();
    else doc.webkitExitFullscreen?.();
  }

  private update() {
    const offset = this.index * -100;
    this.track.style.transform = `translateX(${offset}%)`;

    // Un video fuera de vista no debe seguir sonando
    this.items.forEach((item, i) => {
      if (i !== this.index) item.querySelector('video')?.pause();
    });
  }

  private next() {
    if (this.index < this.items.length - 1) this.index++;
    else this.index = 0; // loop
    this.update();
  }

  private prev() {
    if (this.index > 0) this.index--;
    else this.index = this.items.length - 1;
    this.update();
  }

  private enableDrag(root: HTMLElement) {
    let startX = 0;
    let pressed = false;

    root.addEventListener('mousedown', (e) => {
      pressed = true;
      startX = e.clientX;
    });

    root.addEventListener('mouseup', (e) => {
      // Sin mousedown previo en el carrusel (p. ej. en un botón) no hay arrastre
      if (!pressed) return;
      pressed = false;
      const dx = e.clientX - startX;
      if (dx > 40) this.prev();
      if (dx < -40) this.next();
    });

    // Touch support
    root.addEventListener('touchstart', e => {
      startX = e.touches[0].clientX;
    });

    root.addEventListener('touchend', e => {
      const dx = e.changedTouches[0].clientX - startX;
      if (dx > 50) this.prev();
      if (dx < -50) this.next();
    });
  }

  private trackNav(direction: 'prev' | 'next', project: string) {
    trackService.track('click', {
      category: 'portfolio',
      section: 'projects',
      element: 'project_media_nav',
      label: project,
      source: direction
    });
  }
}
