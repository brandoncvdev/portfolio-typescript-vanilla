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
  private initialized = false;

  constructor(nav: HTMLElement, embla: ReturnType<typeof EmblaCarousel>, items: NavItem[]) {
    this.nav = nav;
    this.items = items;
    this.embla = embla;

    this.buildNav();
    this.initSync();
  }

  private buildNav() {
    const ul = document.createElement('ul');
    ul.style.display = 'flex';
    ul.style.alignItems = 'center';
    ul.style.justifyContent = 'space-between';
    ul.style.listStyle = 'none';
    ul.style.padding = '0';
    ul.style.margin = '0';
    ul.style.gap = '1.5rem';

    const order = ['about', 'skills', 'home', 'projects'];
    order.forEach((key) => {
      const item = this.items.find((r) => r.path === key);
      if (item) ul.appendChild(this.makeLink(item.path, item.title, item.logo!));
    });

    this.nav.innerHTML = '';
    this.nav.appendChild(ul);
  }

  private makeLink(path: string, text: string, logo: string) {
    const li = document.createElement('li');
    if (logo) li.classList.add('logo-item');

    const a = document.createElement('a');
    a.href = `#${path}`;
    a.dataset.path = path;
    if (logo) {
      a.classList.add('logo');
      const img = document.createElement('img');
      img.src = logo;
      // img.height = 100;
      // img.width = 50;
      img.alt = 'Inicio';
      img.className = 'nav-logo';
      img.style.borderRadius = '50%';
      img.style.padding = '0';
      a.appendChild(img);
    } else {
      a.textContent = text;
    }

    li.appendChild(a);
    return li;
  }

  private initSync() {
    const links = this.nav.querySelectorAll<HTMLAnchorElement>('a');

    // 🧭 Nav → Embla
    links.forEach((link, index) => {
      link.addEventListener('click', (e) => {
        e.preventDefault();
        this.embla.scrollTo(index);
        this.updateActive(links, index);
      });
    });

    // 🎞 Embla → Nav (cuando cambia slide)
    this.embla.on('select', () => {
      const currentIndex = this.embla.selectedScrollSnap();
      this.updateActive(links, currentIndex);
    });
  }

  private updateActive(links: NodeListOf<HTMLAnchorElement>, activeIndex: number) {
    links.forEach((a, i) => {
      const isActive = i === activeIndex;

      // ⚙️ Limpieza y seteo manual del atributo
      if (isActive) {
        a.classList.add('active');
        a.setAttribute('aria-current', 'page'); // ✅ valor correcto
      } else {
        a.classList.remove('active');
        a.removeAttribute('aria-current');
      }
    });
  }


  private animateSlide(index: number) {
    const current = this.embla.slideNodes()[index];
    if (!current) return;

    const animItems = current.querySelectorAll('.card, .chip, .btn');
    if (animItems.length) {
      animate(
        animItems,
        { opacity: [0, 1], transform: ['translateY(8px)', 'translateY(0px)'] },
        { duration: 0.4, delay: stagger(0.05) }
      );
    }
  }

  public setDefaultActive(index = 1) {
    const links = this.nav.querySelectorAll<HTMLAnchorElement>('a');
    this.embla.scrollTo(index, false);
    this.updateActive(links, index);
  }

}
