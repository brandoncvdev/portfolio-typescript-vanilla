import { EmblaCarouselType } from 'embla-carousel';
import { SkillPathKonva } from './skill-engine-konva';

export class SkillsManager {
  private cards: HTMLElement[] = [];
  private konvaEngine!: SkillPathKonva;

  init(wrapperId: string, embla: EmblaCarouselType) {
    const container = document.getElementById(wrapperId);

    this.konvaEngine = new SkillPathKonva(container!, {
      disableEmbla: () => embla.reInit({ dragFree: false }),
      enableEmbla: () => embla.reInit({ dragFree: true }),
    });

    document.getElementById("zoom-in")!.onclick = () => {
      this.konvaEngine.zoomIn()
    };
    document.getElementById("zoom-out")!.onclick = () => {
      this.konvaEngine.zoomOut()
    };
    document.getElementById("reset-view")!.onclick = () => {
      this.konvaEngine.resetView();
    }
  }

  private collapseAll() {
    this.cards.forEach(card => {
      console.log('opening card: ', card);
      
      card.classList.remove('expanded', 'visible');
      card.classList.add('collapsed');
    });
  }

  private expand(index: number) {
    this.collapseAll();

    this.cards.forEach((card, i) => {
      if (i === index || i === index - 1 || i === index + 1) {
        card.classList.remove('collapsed');
        card.classList.add('expanded', 'visible');
      }
    });
  }

  public openBubble(name: string): void {
    console.log('opening card: ', name);
    this.konvaEngine.openBubble(name);
  }
}
