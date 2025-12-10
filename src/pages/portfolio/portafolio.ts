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

export class PortfolioComponent extends Component {
  private embla = new EmblaSetup();
  private skills = new SkillsManager();
  private icons = new IconEffects();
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
    // 1) Embla
    this.embla.init('portfolio-viewport', (i) => this.animateSlide(i));

    // ready
    this.embla.instance?.on('init', () => {
      this.embla.instance!.scrollTo(2, false);

      // 2) Skills
      this.skills.init('skills-orbital', this.embla.instance!);

      // 3) Nav
      const navEl = this.el.querySelector('#portfolio-nav') as HTMLElement;
      const navPortf = new PortfolioNav(navEl, this.embla.instance as any, [
        { path: 'about', title: 'Sobre mí', logo: './src/assets/icons/about.svg' },
        { path: 'skills', title: 'Habilidades', logo: './src/assets/icons/skills.svg' },
        { path: 'home', title: 'Inicio', logo: './src/assets/icons/home.svg' },
        { path: 'projects', title: 'Proyectos', logo: './src/assets/icons/projects.svg' },
      ]);
      navPortf.setDefaultActive(1);
    });

    // 4) Icon effects
    this.icons.initLayeredIcons();
    this.icons.initIconInteractions();

    // 5) Projects modal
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
}
