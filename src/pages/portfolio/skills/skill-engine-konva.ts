import Konva from 'konva';

interface EmblaHooks {
  disableEmbla: () => void;
  enableEmbla:  () => void;
}

interface SkillDef {
  name:      string;
  cssVar?:   string;   // variable CSS a leer en runtime
  fallback:  string;   // color por si getComputedStyle falla
}

const SKILLS: SkillDef[] = [
  { name: 'frontend',    fallback: '#4FCDE7' },
  { name: 'backend',     fallback: '#5EEBC6' },
  { name: 'devops',      fallback: '#E14FAD' },
  { name: 'automation',  fallback: '#F4C76C' },
  { name: 'soft-skills', fallback: '#D8E2F0' },
  { name: 'mobile',      fallback: '#D57FF3' },
  { name: 'ai-llms',    fallback: '#A7F3FF' },
];

const readCSSVar = (varName: string): string =>
  getComputedStyle(document.documentElement)
    .getPropertyValue(varName)
    .trim();

const resolveColor = (skill: SkillDef): string => {
  if (!skill.cssVar) return skill.fallback;
  const value = readCSSVar(skill.cssVar);
  return value || skill.fallback;
};

// Devuelve el color de texto con mejor contraste contra el fondo del círculo
const resolveLabelColor = (hexColor: string): string => {
  const hex = hexColor.replace('#', '');
  const r   = parseInt(hex.substring(0, 2), 16);
  const g   = parseInt(hex.substring(2, 4), 16);
  const b   = parseInt(hex.substring(4, 6), 16);
  // Luminancia relativa percibida
  const luminance = (0.299 * r + 0.587 * g + 0.114 * b) / 255;
  // Si el color es muy claro (luminance > 0.55), texto oscuro; si no, texto claro
  return luminance > 0.45 ? 'rgba(10, 15, 30, 0.92)' : 'rgba(255, 255, 255, 0.95)';
};

export class SkillPathKonva {
  stage:           Konva.Stage;
  layer:           Konva.Layer;
  nodes:           Konva.Circle[] = [];
  labels:          Konva.Text[]   = [];
  pills:           Konva.Rect[]   = [];
  spline!:         Konva.Line;
  container:       HTMLElement;
  activeSkillName: string | null  = null;

  private disableEmbla?: () => void;
  private enableEmbla?:  () => void;

  constructor(container: HTMLElement, hooks?: EmblaHooks) {
    this.disableEmbla = hooks?.disableEmbla;
    this.enableEmbla  = hooks?.enableEmbla;
    this.container    = container;

    this.stage = new Konva.Stage({
      container: container as HTMLDivElement,
      width:     container.clientWidth,
      height:    container.clientHeight,
      draggable: true,
    });

    this.stage.on('dragstart', () => this.disableEmbla?.());
    this.stage.on('dragend',   () => this.enableEmbla?.());

    this.layer = new Konva.Layer();
    this.stage.add(this.layer);

    this.handleSlideBlocking();
    this.createSkillNodes();
    this.createSpline();
    this.enableInteractions();
    this.enableZoom();
    this.enableOutsideClickClose();
    this.updateEverything();

    // Mostrar burbuja inicial por defecto
    setTimeout(() => this.openBubble('frontend'), 300);
  }

  handleSlideBlocking() {
    ['pointerdown', 'pointermove', 'touchmove', 'wheel'].forEach(ev => {
      this.container.addEventListener(ev, e => e.stopPropagation());
    });
  }

  createSkillNodes() {
    const w       = this.stage.width();
    const h       = this.stage.height();
    const centerX = w / 2;
    const centerY = h / 2;
    const R       = Math.min(w, h) * 0.28;
    const A       = R * 0.18;
    const freq    = 3;

    SKILLS.forEach((s, i) => {
      const color = resolveColor(s);
      const theta = (i / SKILLS.length) * Math.PI * 2;

      const baseX = centerX + R * Math.cos(theta);
      const baseY = centerY + R * Math.sin(theta);
      let x = baseX + A * Math.cos(theta * freq);
      let y = baseY + A * Math.sin(theta * freq);

      const dx   = x - centerX;
      const dy   = y - centerY;
      x = centerX + dy;
      y = centerY - dx;

      const circle = new Konva.Circle({
        x,
        y,
        radius:       24,
        draggable:    true,
        fill:         color,
        shadowColor:  color,
        shadowBlur:   22,
        shadowOpacity: 0.6,
      });
      (circle as any).skillName = s.name;

      const label = new Konva.Text({
        text:         s.name.toUpperCase(),
        fontSize:     11,
        fontFamily:   'Inter',
        fontStyle:    '600',
        fill:         '#ffffff',
        width:        140,
        x:            x - 70,
        y:            y + 38,
        align:        'center',
        listening:    false,
      });

      // Pill de fondo detrás del label para contraste en cualquier tema
      const PILL_PAD_X = 10;
      const PILL_PAD_Y = 4;
      const pillW = label.width()  + PILL_PAD_X * 2;
      const pillH = label.height() + PILL_PAD_Y * 2;

      const pill = new Konva.Rect({
        x:            x - pillW / 2,
        y:            y + 36 - PILL_PAD_Y,
        width:        pillW,
        height:       pillH,
        fill:         'rgba(10, 12, 20, 0.72)',
        cornerRadius: 20,
        listening:    false,
      });

      this.layer.add(circle);
      this.layer.add(pill);
      this.layer.add(label);
      this.nodes.push(circle);
      this.pills.push(pill);
      this.labels.push(label);
    });
  }

  createSpline() {
    const splineColor = readCSSVar('--color-secondary') || '#00e5b0';

    this.spline = new Konva.Line({
      stroke:      splineColor,
      strokeWidth: 3,
      tension:     0.6,
      closed:      true,
      shadowColor: splineColor,
      shadowBlur:  28,
      listening:   false,
    });

    this.layer.add(this.spline);
    this.spline.moveToBottom();
  }

  updateEverything() {
    const points: number[] = [];
    const PILL_PAD_X = 10;
    const PILL_PAD_Y = 4;

    this.nodes.forEach((node, i) => {
      const x = node.x();
      const y = node.y();
      points.push(x, y);

      const lbl  = this.labels[i];
      const pill = this.pills[i];

      lbl.position({ x: x - lbl.width() / 2, y: y + 38 });

      if (pill) {
        pill.position({
          x: x - (lbl.width() + PILL_PAD_X * 2) / 2,
          y: y + 36 - PILL_PAD_Y,
        });
      }
    });

    this.spline.points(points);
    this.spline.moveToBottom();
    this.nodes.forEach(n  => n.moveToTop());
    this.pills.forEach(p  => p?.moveToTop());
    this.labels.forEach(l => l.moveToTop());
    this.layer.batchDraw();
  }

  enableInteractions() {
    this.nodes.forEach((node) => {
      const skillName = (node as any).skillName as string;

      node.on('dragstart', () => this.disableEmbla?.());
      node.on('dragmove',  () => this.updateEverything());
      node.on('dragend',   () => this.enableEmbla?.());

      node.on('mouseover', () => {
        document.body.style.cursor = 'pointer';
        this.openBubble(skillName);
        node.to({ scaleX: 1.12, scaleY: 1.12, shadowBlur: 26, duration: 0.12 });
      });

      node.on('mouseout', () => {
        document.body.style.cursor = 'default';
        this.closeAllBubbles();
        if (this.activeSkillName !== skillName) {
          node.to({ scaleX: 1, scaleY: 1, shadowBlur: 18, shadowOpacity: 0.5, duration: 0.12 });
        }
      });

      node.on('click tap', () => {
        if (this.activeSkillName === skillName) {
          this.activeSkillName = null;
          this.closeAllBubbles();
          this.updateActiveGlow();
          return;
        }
        this.activeSkillName = skillName;
        this.openBubble(skillName);
      });
    });
  }

  enableZoom() {
    this.stage.on('wheel', (e) => {
      e.evt.preventDefault();
      const scaleBy  = 1.05;
      const oldScale = this.stage.scaleX();
      const pointer  = this.stage.getPointerPosition();
      if (!pointer) return;

      const mouse = {
        x: (pointer.x - this.stage.x()) / oldScale,
        y: (pointer.y - this.stage.y()) / oldScale,
      };

      const direction = e.evt.deltaY > 0 ? -1 : 1;
      const newScale  = direction > 0 ? oldScale * scaleBy : oldScale / scaleBy;

      this.stage.scale({ x: newScale, y: newScale });
      this.stage.position({
        x: pointer.x - mouse.x * newScale,
        y: pointer.y - mouse.y * newScale,
      });
      this.stage.batchDraw();
    });
  }

  openBubble(skillName: string) {
    document.querySelectorAll('.bubble').forEach(el => el.classList.remove('active'));
    const bubble = document.querySelector<HTMLElement>(`.bubble[data-skill="${skillName}"]`);
    if (bubble) bubble.classList.add('active');
    this.activeSkillName = skillName;
    this.updateActiveGlow();
  }

  closeAllBubbles() {
    document.querySelectorAll('.bubble').forEach(el => el.classList.remove('active'));
    this.activeSkillName = null;
  }

  setActiveByExternal(skill: string) {
    this.activeSkillName = skill;
    this.openBubble(skill);
  }

  private updateActiveGlow() {
    this.nodes.forEach(node => {
      const name = (node as any).skillName as string;
      if (name === this.activeSkillName) {
        node.to({ shadowBlur: 45, shadowOpacity: 1,    scaleX: 1.26, scaleY: 1.26, duration: 0.22 });
      } else {
        node.to({ shadowBlur: 16, shadowOpacity: 0.45, scaleX: 1,    scaleY: 1,    duration: 0.22 });
      }
    });
  }

  zoom(delta: number) {
    const scaleBy  = 1.08;
    const oldScale = this.stage.scaleX();
    const newScale = delta > 0 ? oldScale * scaleBy : oldScale / scaleBy;
    const center   = { x: this.stage.width() / 2, y: this.stage.height() / 2 };

    this.stage.scale({ x: newScale, y: newScale });
    this.stage.position({
      x: center.x - (center.x - this.stage.x()) * (newScale / oldScale),
      y: center.y - (center.y - this.stage.y()) * (newScale / oldScale),
    });
    this.stage.batchDraw();
  }

  zoomIn()    { this.zoom(+1); }
  zoomOut()   { this.zoom(-1); }
  resetView() {
    this.stage.scale({ x: 1, y: 1 });
    this.stage.position({ x: 0, y: 0 });
    this.stage.batchDraw();
  }

  private enableOutsideClickClose() {
    const isMobile = window.matchMedia('(max-width: 768px)').matches;
    if (!isMobile) return;

    this.stage.on('pointerdown tap', (e) => {
      if (!this.activeSkillName) return;
      if (e.target instanceof Konva.Circle || e.target instanceof Konva.Text) return;
      this.closeAllBubbles();
      this.updateActiveGlow();
    });
  }
}