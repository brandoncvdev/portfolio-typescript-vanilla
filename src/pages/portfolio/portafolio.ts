import { Component } from 'mapachito';
import { aboutHTML } from './html/about-me';
import { homeHTML } from './html/home';
import { projectsHTML } from './html/projects';
import { navHTML } from './html/nav';
import { skillsHTML } from './html/skills';
import { animate, stagger } from '@motionone/dom';
import { EmblaSetup } from './embla/embla-setup';
import { SkillsManager } from './skills/skills';
import { IconEffects } from './effects/icons';
import { ProjectsManager } from './projects/projects';
import { PortfolioNav } from '../../core/portfolio-nav';
import { trackService } from '../../core/services/track.service';

const INITIAL_INDEX = 2;

const NAV_ITEMS = [
  { path: 'about',    title: 'Sobre mí',     logo: 'icons/about.svg'    },
  { path: 'skills',   title: 'Habilidades',  logo: 'icons/skills.svg'   },
  { path: 'home',     title: 'Inicio',       logo: 'icons/home.svg'     },
  { path: 'projects', title: 'Proyectos',    logo: 'icons/projects.svg' },
];

export class PortfolioComponent extends Component {
  private embla        = new EmblaSetup();
  private skills       = new SkillsManager();
  private icons        = new IconEffects();
  private projectManager = new ProjectsManager();

  render() {
    this.setHTML(`
      <div class="carousel" id="portfolio-carousel" aria-live="polite">
        <div class="carousel__viewport" id="portfolio-viewport">
          <div class="carousel__container" id="portfolio-track">
            ${aboutHTML}
            ${skillsHTML}
            ${homeHTML}
            ${projectsHTML}
          </div>
        </div>
      </div>
      ${navHTML}
    `);
  }

  onMount() {
    let lastSection = -1;

    this.embla.init('portfolio-viewport', (i) => {
      if (i === lastSection) return;
      lastSection = i;
      trackService.track('section_view', {
        category: 'portfolio',
        section: this.getSectionByIndex(i),
        index: i,
        source: 'embla_scroll'
      });
      this.animateSlide(i);
    });

    this.embla.instance?.on('init', () => {
      trackService.track('section_view', {
        category: 'portfolio',
        screen: 'portfolio',
        section: this.getSectionByIndex(INITIAL_INDEX),
        index: INITIAL_INDEX,
        source: 'initial_load'
      });

      this.embla.instance!.scrollTo(INITIAL_INDEX, false);
      this.skills.init('skills-orbital', this.embla.instance!);

      const navEl = this.el.querySelector<HTMLElement>('#portfolio-nav');
      if (navEl) {
        const nav = new PortfolioNav(navEl, this.embla.instance!, NAV_ITEMS);
        nav.setDefaultActive(INITIAL_INDEX);
      }
    });

    this.icons.initLayeredIcons();
    this.icons.initIconInteractions();
    this.projectManager.init();
  }

  private animateSlide(index: number) {
    const slides = this.embla.instance?.slideNodes?.();

    if (index === 1) {
      this.skills.openBubble('frontend');
    }

    const current = slides?.[index];
    if (!current?.isConnected) return;

    const animItems = current.querySelectorAll('.card, .chip, .btn, .skill-card');
    if (!animItems.length) return;

    animate(
      animItems,
      { opacity: [0, 1], transform: ['translateY(8px)', 'translateY(0)'] },
      { duration: 0.4, delay: stagger(0.05) }
    );
  }

  private getSectionByIndex(index: number): string {
    return NAV_ITEMS[index]?.path ?? 'unknown';
  }
}