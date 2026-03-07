import { animate } from '@motionone/dom';
import { trackService } from "../../../core/services/track.service";

interface FullscreenFix extends HTMLElement {
  webkitRequestFullscreen?: () => void;
  msRequestFullscreen?: () => void;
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
  }

  open(content: string) {
    this.backdrop.innerHTML = `
      <div class="modal active">
        <button class="close" aria-label="Cerrar">&times;</button>
        ${content}
      </div>
    `;
    this.backdrop.classList.add('active');
    this.backdrop.querySelector('.close')?.addEventListener('click', () => this.close());

    // animación de entrada
    const modal = this.backdrop.querySelector('.modal');
    if (modal) {
      animate(modal, { opacity: [0, 1], transform: ['scale(0.95)', 'scale(1)'] }, { duration: 0.25 });
    }
  }

  close() {
    const modal = this.backdrop.querySelector('.modal');
    if (!modal) return;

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
    this.update();
    this.enableDrag(root);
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

    // 1️⃣ Click simple → entrar a fullscreen
    mediaEls.forEach((mediaEl) => {
      mediaEl.addEventListener('click', () => {
        activeMediaEl = mediaEl;

        if (!isFullscreen) {
          this.enterFullscreen(root);

          trackService.track('open', {
            category: 'portfolio',
            section: 'projects',
            element: 'project_media_viewer',
            label: project
          });

          isFullscreen = true;
        }
      });
    });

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

    // 5️⃣ Reset al salir de fullscreen
    document.addEventListener('fullscreenchange', () => {
      if (!document.fullscreenElement) {
        isFullscreen = false;
        activeMediaEl = null;
        resetTransform();
      }
    });
  }

  private enterFullscreen(root: HTMLElement) {
    const el = root as FullscreenFix;

    if (el.requestFullscreen) el.requestFullscreen();
    else if (el.webkitRequestFullscreen) el.webkitRequestFullscreen();
    else if (el.msRequestFullscreen) el.msRequestFullscreen();
  }

  private update() {
    const offset = this.index * -100;
    this.track.style.transform = `translateX(${offset}%)`;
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
