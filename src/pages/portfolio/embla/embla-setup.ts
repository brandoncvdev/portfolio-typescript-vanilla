import EmblaCarousel from 'embla-carousel';

export class EmblaSetup {
  instance?: ReturnType<typeof EmblaCarousel>;

  init(viewportId: string, onSelect?: (index: number) => void) {
    const viewport = document.getElementById(viewportId);
    if (!viewport) {
      console.warn(`[EmblaSetup] viewport not found: #${viewportId}`);
      return;
    }

    this.destroy();

    this.instance = EmblaCarousel(viewport, {
      loop: false,
      align: 'start',
    });

    if (onSelect) {
      this.instance.on('select', () => {
        const idx = this.instance!.selectedScrollSnap();
        onSelect(idx);
      });
    }
  }

  destroy() {
    if (this.instance) {
      this.instance.destroy();
      this.instance = undefined;
    }
  }
}
