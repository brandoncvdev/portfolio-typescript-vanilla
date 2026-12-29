import type EmblaCarousel from 'embla-carousel';
import { animate, stagger } from '@motionone/dom';

export interface NavItem {
  path: string;
  title: string;
  logo?: string;
}

export class PortfolioNav {
  private nav: HTMLElement;
  private items: NavItem[];
  private embla: ReturnType<typeof EmblaCarousel>;

  constructor(
    nav: HTMLElement,
    embla: ReturnType<typeof EmblaCarousel>,
    items: NavItem[]
  ) {
    this.nav = nav;
    this.items = items;
    this.embla = embla;

    this.buildNav();
    this.initSync();
  }

  private buildNav() {
    const ORDER = ['about', 'skills', 'home', 'projects'];
    const ul = document.createElement('ul');

    ORDER.forEach(key => {
      const item = this.items.find(r => r.path === key);
      if (item) ul.appendChild(this.makeLink(item.path, item.title, item.logo));
    });

    this.nav.innerHTML = '';
    this.nav.appendChild(ul);
  }

  private makeLink(path: string, text: string, logo?: string): HTMLLIElement {
    const li = document.createElement('li');
    const a = document.createElement('a');

    a.href = `#${path}`;
    a.dataset.path = path;

    if (logo) {
      li.classList.add('logo-item');
      a.classList.add('logo');

      const img = document.createElement('img');
      img.src = logo;
      img.alt = text;
      img.className = 'nav-logo';
      a.appendChild(img);
    } else {
      a.textContent = text;
    }

    li.appendChild(a);
    return li;
  }

  private initSync() {
    const links = this.nav.querySelectorAll<HTMLAnchorElement>('a');

    // Nav → Embla
    links.forEach((link, index) => {
      link.addEventListener('click', e => {
        e.preventDefault();
        this.embla.scrollTo(index);
        this.updateActive(links, index);
      });
    });

    // Embla → Nav
    this.embla.on('select', () => {
      this.updateActive(links, this.embla.selectedScrollSnap());
    });
  }

  private updateActive(links: NodeListOf<HTMLAnchorElement>, activeIndex: number) {
    links.forEach((a, i) => {
      const isActive = i === activeIndex;
      a.classList.toggle('active', isActive);
      isActive
        ? a.setAttribute('aria-current', 'page')
        : a.removeAttribute('aria-current');
    });
  }

  private animateSlide(index: number) {
    const current = this.embla.slideNodes()[index];
    if (!current) return;

    const animItems = current.querySelectorAll('.card, .chip, .btn');
    if (!animItems.length) return;

    animate(
      animItems,
      { opacity: [0, 1], transform: ['translateY(8px)', 'translateY(0)'] },
      { duration: 0.4, delay: stagger(0.05) }
    );
  }

  public setDefaultActive(index = 1) {
    const links = this.nav.querySelectorAll<HTMLAnchorElement>('a');
    this.embla.scrollTo(index, false);
    this.updateActive(links, index);
  }
}