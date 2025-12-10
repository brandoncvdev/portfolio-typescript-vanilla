export class GlobalTooltip {
  tooltipEl!: HTMLDivElement;
  
  constructor() {
    // this.tooltipEl = document.createElement('div');
    // this.tooltipEl.id = 'global-tooltip';
    this.tooltipEl = document.getElementById('global-tooltip') as HTMLDivElement;

    document.addEventListener("mouseover", (e) => {
      const target = (e.target as HTMLElement).closest("[data-tip]");
      if (!target) return this.hide();

      const text = target.getAttribute("data-tip");
      if (!text) return;

      this.show(text, target as HTMLElement);
    });

    document.addEventListener("mousemove", (e) => {
      this.reposition(e.clientX, e.clientY);
    });

    document.addEventListener("mouseout", (e) => {
      const target = (e.target as HTMLElement).closest("[data-tip]");
      if (target) this.hide();
    });
  }

  show(text: string, el: HTMLElement) {
    this.tooltipEl.textContent = text;
    this.tooltipEl.style.opacity = "1";
  }

  hide() {
    this.tooltipEl.style.opacity = "0";
  }

  reposition(x: number, y: number) {
    this.tooltipEl.style.left = `${x}px`;
    this.tooltipEl.style.top = `${y - 18}px`;
  }
}
