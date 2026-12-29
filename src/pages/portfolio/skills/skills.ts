import { EmblaCarouselType } from 'embla-carousel';
import { SkillPathKonva } from './skill-engine-konva';

interface EmblaHooks {
  disableEmbla: () => void;
  enableEmbla: () => void;
}

export class SkillsManager {
  private konvaEngine!: SkillPathKonva;

  init(wrapperId: string, embla: EmblaCarouselType) {
    const container = document.getElementById(wrapperId);
    if (!container) {
      console.warn(`SkillsManager: contenedor #${wrapperId} no encontrado`);
      return;
    }

    const hooks: EmblaHooks = {
      disableEmbla: () => embla.reInit({ dragFree: false }),
      enableEmbla:  () => embla.reInit({ dragFree: true }),
    };

    this.konvaEngine = new SkillPathKonva(container, hooks);

    this.bindControl('zoom-in',     () => this.konvaEngine.zoomIn());
    this.bindControl('zoom-out',    () => this.konvaEngine.zoomOut());
    this.bindControl('reset-view',  () => this.konvaEngine.resetView());
  }

  private bindControl(id: string, handler: () => void) {
    const el = document.getElementById(id);
    if (el) {
      el.addEventListener('click', handler);
    } else {
      console.warn(`SkillsManager: control #${id} no encontrado`);
    }
  }

  public openBubble(name: string): void {
    this.konvaEngine?.openBubble(name);
  }
}