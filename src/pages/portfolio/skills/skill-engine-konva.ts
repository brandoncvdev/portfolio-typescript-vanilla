import Konva from "konva";

const SKILLS = [
  { name: "frontend",     color: "#4FCDE7" },
  { name: "backend",      color: "#5EEBC6" },
  { name: "devops",       color: "#E14FAD" },
  { name: "automation",   color: "#F4C76C" },
  { name: "soft-skills",  color: "#D8E2F0" },
  { name: "mobile",       color: "#D57FF3" },
  { name: "ai-llms",       color: "#A7F3FF" },
];

export class SkillPathKonva {
  stage: Konva.Stage;
  layer: Konva.Layer;

  nodes: Konva.Circle[] = [];
  labels: Konva.Text[] = [];
  spline!: Konva.Line;

  container: HTMLElement;
  activeSkillName: string | null = null;

  disableEmbla: (() => void) | undefined;
  enableEmbla: (() => void) | undefined;

  constructor(container: HTMLElement, hooks?: any) {
    this.disableEmbla = hooks?.disableEmbla;
    this.enableEmbla = hooks?.enableEmbla;
    this.container = container;

    this.stage = new Konva.Stage({
      container: container as HTMLDivElement,
      width: container.clientWidth,
      height: container.clientHeight,
      draggable: true,
    });

    // disable Embla when dragging canvas
    this.stage.on("dragstart", () => this.disableEmbla?.());
    this.stage.on("dragend",   () => this.enableEmbla?.());

    this.layer = new Konva.Layer();
    this.stage.add(this.layer);

    this.handleSlideBlocking();

    this.createSkillNodes();
    this.createSpline();
    this.enableInteractions();
    this.enableZoom();
    this.updateEverything();
  }

  /* ========================================================
      BLOQUEAR SCROLL DE EMBLA (importante)
  ======================================================== */
  handleSlideBlocking() {
    ["pointerdown", "pointermove", "touchmove", "wheel"].forEach(ev => {
      this.container.addEventListener(ev, e => e.stopPropagation());
    });
  }

  /* ========================================================
      CREATE SKILL CIRCLES (anchors)
  ======================================================== */
  createSkillNodes() {
    const w = this.stage.width();
    const h = this.stage.height();
    const centerX = w / 2;
    const centerY = h / 2;

    const R = Math.min(w, h) * 0.28;
    const A = R * 0.18;
    const freq = 3;

    SKILLS.forEach((s, i) => {
      const theta = (i / SKILLS.length) * Math.PI * 2;

      // círculo base + torsión ADN
      const baseX = centerX + R * Math.cos(theta);
      const baseY = centerY + R * Math.sin(theta);
      let x = baseX + A * Math.cos(theta * freq);
      let y = baseY + A * Math.sin(theta * freq);

      const dx = x - centerX;
      const dy = y - centerY;

      const rotX = centerX + dy;
      const rotY = centerY - dx;

      x = rotX;
      y = rotY;

      const circle = new Konva.Circle({
        x,
        y,
        radius: 24,
        draggable: true,
        fill: s.color,
        shadowColor: s.color,
        shadowBlur: 22,
        shadowOpacity: 0.6,
      });
      (circle as any).skillName = s.name;

      const label = new Konva.Text({
        text: s.name.toUpperCase(),
        fontSize: 16,
        fontFamily: "Inter",
        fill: "rgba(255,255,255,0.95)",
        shadowColor: s.color,
        shadowBlur: 12,
        shadowOpacity: 0.8,
        width: 140,
        x: x - 70,
        y: y + 34,
        align: "center",
      });

      this.layer.add(circle);
      this.layer.add(label);

      this.nodes.push(circle);
      this.labels.push(label);
    });
  }

  /* ========================================================
      BUILD SPLINE
  ======================================================== */
  createSpline() {
    this.spline = new Konva.Line({
      stroke: "#7fffd4",
      strokeWidth: 4,
      tension: 0.6,
      closed: true,
      shadowColor: "#7fffd4",
      shadowBlur: 30,
      listening: false,
    });

    this.layer.add(this.spline);
    this.spline.moveToBottom();
  }

  /* ========================================================
      UPDATE LINE + LABELS
  ======================================================== */
  updateEverything() {
    const points: number[] = [];

    this.nodes.forEach((node, i) => {
      const x = node.x();
      const y = node.y();

      points.push(x, y);

      const lbl = this.labels[i];
      lbl.position({ x: x - lbl.width() / 2, y: y + 32 });
    });

    this.spline.points(points);

    this.spline.moveToBottom();
    this.nodes.forEach(n => n.moveToTop());
    this.labels.forEach(l => l.moveToTop());

    this.layer.batchDraw();
  }

  /* ========================================================
      NODE INTERACTIONS
  ======================================================== */
  enableInteractions() {
    this.nodes.forEach((node, index) => {
      const skillName = (node as any).skillName;
      const label = this.labels[index];

      // DRAG
      node.on("dragstart", () => this.disableEmbla?.());
      node.on("dragmove", () => this.updateEverything());
      node.on("dragend",   () => this.enableEmbla?.());

      // HOVER — abre burbuja pero NO toca activeGlow
      node.on("mouseover", () => {
        document.body.style.cursor = "pointer";

        // if (!this.activeSkillName) 
this.openBubble(skillName);
        node.to({
          scaleX: 1.12,
          scaleY: 1.12,
          shadowBlur: this.activeSkillName === skillName ? 45 : 26,
          duration: 0.12,
        });

        label.to({ scaleX: 1.05, scaleY: 1.05, duration: 0.12 });
      });

      node.on("mouseout", () => {
        document.body.style.cursor = "default";

        // Si no hay activo → cerrar burbujas
        // if (!this.activeSkillName) {
          this.closeAllBubbles();
        // }

        // Reset sólo si NO es el activo
        if (this.activeSkillName !== skillName) {
          node.to({
            scaleX: 1,
            scaleY: 1,
            shadowBlur: 18,
            shadowOpacity: 0.5,
            duration: 0.12,
          });
        }

        label.to({ scaleX: 1, scaleY: 1, duration: 0.12 });
      });

      // CLICK — toggle
      node.on("click tap", () => {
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

  /* ========================================================
      ZOOM
  ======================================================== */
  enableZoom() {
    this.stage.on("wheel", (e) => {
      e.evt.preventDefault();

      const scaleBy = 1.05;
      const oldScale = this.stage.scaleX();
      const pointer = this.stage.getPointerPosition();
      if (!pointer) return;

      const mouse = {
        x: (pointer.x - this.stage.x()) / oldScale,
        y: (pointer.y - this.stage.y()) / oldScale,
      };

      const direction = e.evt.deltaY > 0 ? -1 : 1;
      const newScale =
        direction > 0 ? oldScale * scaleBy : oldScale / scaleBy;

      this.stage.scale({ x: newScale, y: newScale });
      this.stage.position({
        x: pointer.x - mouse.x * newScale,
        y: pointer.y - mouse.y * newScale,
      });

      this.stage.batchDraw();
    });
  }

  /* ========================================================
      BUBBLE OPEN / CLOSE
  ======================================================== */
  openBubble(skillName: string) {
    document.querySelectorAll(".bubble").forEach(el => el.classList.remove("active"));

    const bubble = document.querySelector(
      `.bubble[data-skill="${skillName}"]`
    ) as HTMLElement;

    if (bubble) bubble.classList.add("active");

    this.activeSkillName = skillName;

    this.updateActiveGlow();
  }

  closeAllBubbles() {
    document.querySelectorAll(".bubble").forEach(el => el.classList.remove("active"));
    this.activeSkillName = null;
  }

  /* ========================================================
      EXTERNAL CALL — from Portfolio
  ======================================================== */
  setActiveByExternal(skill: string) {
    this.activeSkillName = skill;
    this.openBubble(skill);
  }

  /* ========================================================
      GLOW LOGIC
  ======================================================== */
  private updateActiveGlow() {
    this.nodes.forEach((node) => {
      const name = (node as any).skillName;

      if (name === this.activeSkillName) {
        node.to({
          shadowBlur: 45,
          shadowOpacity: 1,
          scaleX: 1.26,
          scaleY: 1.26,
          duration: 0.22,
        });
      } else {
        node.to({
          shadowBlur: 16,
          shadowOpacity: 0.45,
          scaleX: 1,
          scaleY: 1,
          duration: 0.22,
        });
      }
    });
  }

  /* ========================================================
      DEBUG
  ======================================================== */
  logPositions() {
    console.log(
      "🔍 Layout actual:",
      this.nodes.map((n) => ({
        skill: (n as any).skillName,
        x: n.x(),
        y: n.y(),
      }))
    );
  }

  zoom(delta: number) {
    const scaleBy = 1.08;
    const oldScale = this.stage.scaleX();
    const newScale = delta > 0 ? oldScale * scaleBy : oldScale / scaleBy;

    const center = {
      x: this.stage.width() / 2,
      y: this.stage.height() / 2,
    };

    this.stage.scale({ x: newScale, y: newScale });

    this.stage.position({
      x: center.x - (center.x - this.stage.x()) * (newScale / oldScale),
      y: center.y - (center.y - this.stage.y()) * (newScale / oldScale),
    });

    this.stage.batchDraw();
  }

  zoomIn() {
    this.zoom(+1);
  }

  zoomOut() {
    this.zoom(-1);
  }
  resetView() {
    this.stage.scale({ x: 1, y: 1 });
    this.stage.position({ x: 0, y: 0 });
    this.stage.batchDraw();
  }

}
