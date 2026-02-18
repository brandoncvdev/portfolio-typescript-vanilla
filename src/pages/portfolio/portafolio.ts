import { Component } from 'mapachito';

import { aboutHTML } from './html/about-me';
import { homeHTML } from './html/home';
import { projectsHTML } from './html/projects';
import { navHTML } from './html/nav';

import { animate, stagger } from '@motionone/dom';

import { EmblaSetup } from './embla/embla-setup';
import { SkillsManager } from './skills/skills';
import { skillsHTML } from './html/skills';
import { IconEffects } from './effects/icons';
import { ProjectsManager } from './projects/projects';
import { PortfolioNav } from '../../core/portfolio-nav';
import { trackService } from "../../core/services/track.service";

export class PortfolioComponent extends Component {
  private embla = new EmblaSetup();
  private skills = new SkillsManager();
  private icons = new IconEffects();
  private projectManager = new ProjectsManager();
  private navItems = [
    { path: 'about', title: 'Sobre mí', logo: 'icons/about.svg' },
    { path: 'skills', title: 'Habilidades', logo: 'icons/skills.svg' },
    { path: 'home', title: 'Inicio', logo: 'icons/home.svg' },
    { path: 'projects', title: 'Proyectos', logo: 'icons/projects.svg' },
  ];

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
      const initialIndex = 2;
      trackService.track('section_view', {
        category: 'portfolio',
        screen: 'portfolio',
        section: this.getSectionByIndex(initialIndex),
        index: initialIndex,
        source: 'initial_load'
      });

      this.embla.instance!.scrollTo(initialIndex, false);

      this.skills.init('skills-orbital', this.embla.instance!);

      const navEl = this.el.querySelector('#portfolio-nav') as HTMLElement;
      const navPortf = new PortfolioNav(
        navEl,
        this.embla.instance as any,
        this.navItems
      );
      navPortf.setDefaultActive(initialIndex);
    });

    this.icons.initLayeredIcons();
    this.icons.initIconInteractions();
    this.projectManager.init();
  }

  private animateSlide(index: number) {
    const slides = this.embla.instance?.slideNodes?.();

    if (index === 1) { 
      this.skills.openBubble("frontend");
    }

    const current = slides?.[index];
    if (!current || !current.isConnected) return;

    const animItems = current.querySelectorAll('.card, .chip, .btn, .skill-card');
    if (!animItems.length) return;

    animate(
      animItems,
      { opacity: [0, 1], transform: ['translateY(8px)', 'translateY(0px)'] },
      { duration: 0.4, delay: stagger(0.05) }
    );
  }

  private getSectionByIndex(index: number) {
    return this.navItems[index]?.path ?? 'unknown';
  }
}
