export type ParticleKind = "protein" | "cocoa" | "gold";

export type ParticleLayer = "fg" | "mid" | "bg";

export interface Particle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  size: number;
  life: number;
  maxLife: number;
  kind: ParticleKind;
  rotation: number;
  spin: number;
  turbulence: number;
  aspect: number;
  opacity: number;
  layer: ParticleLayer;
  drag: number;
  tint: number;
  glow: boolean;
  settled: boolean;
  active: boolean;
  /** Local settle Y for protein near bowls (absolute px). */
  localSurface: number;
}

export interface ParticleEngineOptions {
  width: number;
  height: number;
  density?: number;
  /** Multiplies particle size at spawn (Products hero uses >1 for photo-scale read). */
  sizeBoost?: number;
}

/** Normalized emit zones tied to showcase composition (desktop defaults). */
export interface EmitZones {
  /** Whey jar / creatine platter / scoop region */
  protein: { x: number; y: number; w: number; h: number };
  /** Cocoa bowl region */
  cocoa: { x: number; y: number; w: number; h: number };
  /** God-ray / product atmosphere — never the text column */
  gold: { x: number; y: number; w: number; h: number };
}

const LAYER_SCALE: Record<ParticleLayer, number> = {
  fg: 1.12,
  mid: 1,
  bg: 0.58,
};

const LAYER_ALPHA: Record<ParticleLayer, number> = {
  fg: 0.92,
  mid: 0.78,
  bg: 0.38,
};

function pickLayer(rng: number): ParticleLayer {
  if (rng < 0.15) return "fg";
  if (rng < 0.7) return "mid";
  return "bg";
}

function inZone(
  width: number,
  height: number,
  zone: { x: number; y: number; w: number; h: number },
  pad = 0,
) {
  const x = width * (zone.x + Math.random() * zone.w);
  const y = height * (zone.y + pad + Math.random() * Math.max(0.05, zone.h - pad));
  return { x, y };
}

/**
 * Premium photorealistic ingredient particle engine.
 * Public API preserved: resize, clear, seedAmbientGold, burst*, update, draw, emit rates.
 * Particles are localized to ingredient zones — not a full-screen demo field.
 */
export class ParticleEngine {
  particles: Particle[] = [];
  width: number;
  height: number;
  density: number;
  sizeBoost: number;
  surfaceY: number;
  proteinEmitRate = 0;
  cocoaEmitRate = 0;
  goldEmitRate = 0;
  cameraZoom = 1;
  zones: EmitZones = {
    protein: { x: 0.4, y: 0.36, w: 0.28, h: 0.4 },
    cocoa: { x: 0.62, y: 0.36, w: 0.2, h: 0.3 },
    gold: { x: 0.38, y: 0.06, w: 0.48, h: 0.55 },
  };

  private emitAccProtein = 0;
  private emitAccCocoa = 0;
  private emitAccGold = 0;
  private pool: Particle[] = [];
  private time = 0;
  private readonly maxPool: number;

  constructor(options: ParticleEngineOptions) {
    this.width = options.width;
    this.height = options.height;
    this.density = options.density ?? 1;
    this.sizeBoost = options.sizeBoost ?? 1;
    this.surfaceY = options.height * 0.72;
    this.maxPool = 900;
  }

  /** Tune zones for portrait mobile composition (ingredients sit lower). */
  setMobileLayout(mobile: boolean) {
    if (mobile) {
      this.zones = {
        protein: { x: 0.18, y: 0.48, w: 0.55, h: 0.38 },
        cocoa: { x: 0.48, y: 0.5, w: 0.4, h: 0.32 },
        gold: { x: 0.2, y: 0.12, w: 0.65, h: 0.45 },
      };
    } else {
      this.zones = {
        protein: { x: 0.4, y: 0.36, w: 0.28, h: 0.4 },
        cocoa: { x: 0.62, y: 0.36, w: 0.2, h: 0.3 },
        gold: { x: 0.38, y: 0.06, w: 0.48, h: 0.55 },
      };
    }
  }

  resize(width: number, height: number) {
    this.width = width;
    this.height = height;
    this.surfaceY = height * 0.72;
  }

  clear() {
    for (const p of this.particles) this.release(p);
    this.particles = [];
    this.emitAccProtein = 0;
    this.emitAccCocoa = 0;
    this.emitAccGold = 0;
  }

  seedAmbientGold(count: number) {
    const n = Math.floor(count * this.density);
    for (let i = 0; i < n; i++) {
      this.particles.push(this.createGold(true));
    }
  }

  private acquire(): Particle {
    const p = this.pool.pop();
    if (p) {
      p.active = true;
      p.settled = false;
      p.glow = false;
      p.localSurface = 0;
      return p;
    }
    return {
      x: 0,
      y: 0,
      vx: 0,
      vy: 0,
      size: 1,
      life: 0,
      maxLife: 100,
      kind: "protein",
      rotation: 0,
      spin: 0,
      turbulence: 0.2,
      aspect: 1,
      opacity: 1,
      layer: "mid",
      drag: 0.99,
      tint: 0.5,
      glow: false,
      settled: false,
      active: true,
      localSurface: 0,
    };
  }

  private release(p: Particle) {
    p.active = false;
    if (this.pool.length < this.maxPool) this.pool.push(p);
  }

  private createProtein(fine = false): Particle {
    const p = this.acquire();
    const layer = pickLayer(Math.random());
    const roll = Math.random();
    const isDust = fine || roll < 0.62;
    const isLarge = !isDust && roll > 0.9;
    const base = isDust
      ? 0.35 + Math.random() * 1.05
      : isLarge
        ? 2.0 + Math.random() * 1.8
        : 1.1 + Math.random() * 1.9;

    const z = this.zones.protein;
    // Spawn near top of whey/creatine zone — short fall toward bowls, not from screen top
    const pos = inZone(this.width, this.height, z, 0);
    const surface =
      this.height * (z.y + z.h * (0.72 + Math.random() * 0.18));

    p.kind = "protein";
    p.layer = layer;
    p.x = pos.x;
    p.y = fine
      ? surface - 4 - Math.random() * 18
      : this.height * z.y + Math.random() * (this.height * z.h * 0.35);
    p.vx = (Math.random() - 0.5) * (isDust ? 0.35 : 0.18);
    p.vy = 0.18 + Math.random() * (isDust ? 0.55 : 0.75);
    p.size = base * LAYER_SCALE[layer] * this.sizeBoost;
    p.aspect = 0.5 + Math.random() * 0.55;
    p.life = 0;
    p.maxLife = isDust ? 120 + Math.random() * 90 : 150 + Math.random() * 110;
    p.rotation = Math.random() * Math.PI * 2;
    p.spin = (Math.random() - 0.5) * (isDust ? 0.05 : 0.028);
    p.turbulence = 0.15 + Math.random() * 0.35;
    const opacityBoost = this.sizeBoost > 1 ? 1.35 : 1;
    p.opacity =
      (isDust ? 0.24 + Math.random() * 0.32 : 0.4 + Math.random() * 0.36) *
      LAYER_ALPHA[layer] *
      opacityBoost;
    p.drag = isDust ? 0.984 : 0.992;
    p.tint = Math.random();
    p.glow = false;
    p.settled = false;
    p.localSurface = surface;
    return p;
  }

  private createCocoa(mode: "core" | "dust" = "core"): Particle {
    const p = this.acquire();
    const layer = pickLayer(Math.random());
    // Prefer soft dust — avoid explosive core bursts
    const isDust = mode === "dust" || Math.random() < 0.72;
    const z = this.zones.cocoa;
    const originX = this.width * (z.x + z.w * (0.35 + Math.random() * 0.4));
    const originY = this.height * (z.y + z.h * (0.45 + Math.random() * 0.35));
    // Gentle lift / drift — organic, not a fan explosion
    const angle = -Math.PI * 0.55 + Math.random() * Math.PI * 0.7;
    const speed = isDust
      ? 0.15 + Math.random() * 0.55
      : 0.25 + Math.random() * 0.75;
    const base = isDust ? 0.35 + Math.random() * 1.2 : 0.9 + Math.random() * 2.0;

    p.kind = "cocoa";
    p.layer = layer;
    p.x = originX + (Math.random() - 0.5) * 10;
    p.y = originY + (Math.random() - 0.5) * 8;
    p.vx = Math.cos(angle) * speed * (0.5 + Math.random() * 0.5);
    p.vy = Math.sin(angle) * speed * 0.45 - Math.random() * 0.35;
    p.size = base * LAYER_SCALE[layer] * this.sizeBoost;
    p.aspect = 0.55 + Math.random() * 0.65;
    p.life = 0;
    p.maxLife = isDust ? 100 + Math.random() * 90 : 120 + Math.random() * 100;
    p.rotation = Math.random() * Math.PI * 2;
    p.spin = (Math.random() - 0.5) * 0.06;
    p.turbulence = 0.28 + Math.random() * 0.45;
    const opacityBoost = this.sizeBoost > 1 ? 1.4 : 1;
    p.opacity =
      (isDust ? 0.2 + Math.random() * 0.28 : 0.3 + Math.random() * 0.32) *
      LAYER_ALPHA[layer] *
      opacityBoost;
    p.drag = isDust ? 0.972 : 0.984;
    p.tint = Math.random();
    p.glow = false;
    p.settled = false;
    p.localSurface = originY + this.height * 0.08;
    return p;
  }

  private createGold(ambient = false): Particle {
    const p = this.acquire();
    const layer = pickLayer(Math.random() * 0.85 + 0.1);
    const tiny = Math.random() < 0.82;
    const z = this.zones.gold;
    const pos = inZone(this.width, this.height, z);

    p.kind = "gold";
    p.layer = layer;
    p.x = pos.x;
    p.y = ambient ? pos.y : this.height * (z.y + Math.random() * z.h * 0.7);
    p.vx = (Math.random() - 0.5) * 0.12;
    p.vy = -0.02 - Math.random() * 0.08;
    p.size =
      (tiny ? 0.3 + Math.random() * 0.75 : 0.7 + Math.random() * 1.0) *
      LAYER_SCALE[layer] *
      this.sizeBoost;
    p.aspect = 0.7 + Math.random() * 0.45;
    p.life = ambient ? Math.random() * 90 : 0;
    p.maxLife = 220 + Math.random() * 180;
    p.rotation = Math.random() * Math.PI;
    p.spin = (Math.random() - 0.5) * 0.015;
    p.turbulence = 0.1 + Math.random() * 0.2;
    const opacityBoost = this.sizeBoost > 1 ? 1.55 : 1;
    p.opacity =
      (0.12 + Math.random() * 0.28) *
      LAYER_ALPHA[layer] *
      (0.7 + Math.random() * 0.35) *
      opacityBoost;
    p.drag = 0.997;
    p.tint = Math.random();
    // Soft glow on larger flecks when boosted for photo-scale read
    p.glow = !tiny && Math.random() < (this.sizeBoost > 1 ? 0.28 : 0.12);
    p.settled = false;
    p.localSurface = 0;
    return p;
  }

  /** Soft cocoa lift near the bowl — not an explosive burst. */
  burstCocoa(count: number) {
    const n = Math.floor(count * this.density * 0.65);
    for (let i = 0; i < n; i++) {
      this.particles.push(this.createCocoa(Math.random() < 0.85 ? "dust" : "core"));
    }
  }

  /** Localized protein fall near whey / creatine — not a screen-wide cascade. */
  burstProtein(count: number) {
    const n = Math.floor(count * this.density * 0.7);
    for (let i = 0; i < n; i++) {
      this.particles.push(this.createProtein(Math.random() < 0.55));
    }
  }

  update(dt: number) {
    const step = Math.min(dt, 32);
    const tScale = step * 0.06;
    this.time += tScale;

    this.emitAccProtein += this.proteinEmitRate * this.density * (step / 16);
    this.emitAccCocoa += this.cocoaEmitRate * this.density * (step / 16);
    this.emitAccGold += this.goldEmitRate * this.density * (step / 16);

    while (this.emitAccProtein >= 1) {
      this.particles.push(this.createProtein(Math.random() < 0.65));
      this.emitAccProtein -= 1;
    }
    while (this.emitAccCocoa >= 1) {
      this.particles.push(this.createCocoa("dust"));
      this.emitAccCocoa -= 1;
    }
    while (this.emitAccGold >= 1) {
      this.particles.push(this.createGold());
      this.emitAccGold -= 1;
    }

    const splashBudget = Math.floor(18 * this.density);
    let splashCount = 0;
    const alive: Particle[] = [];
    const maxParticles = Math.floor((this.density < 0.5 ? 220 : 420) * Math.max(0.35, this.density));

    const zP = this.zones.protein;
    const proteinLeft = this.width * zP.x - 20;
    const proteinRight = this.width * (zP.x + zP.w) + 20;

    for (let i = 0; i < this.particles.length; i++) {
      const p = this.particles[i];
      p.life += tScale;
      const age = p.life;

      if (p.kind === "protein") {
        if (!p.settled) {
          p.vy += 0.028 * tScale;
          p.vx += Math.sin(age * 0.08 + p.turbulence * 10 + this.time) * 0.01 * p.turbulence;
          p.vx *= p.drag;
          p.vy *= 0.999;

          // Keep drift inside whey/creatine band
          if (p.x < proteinLeft) p.vx += 0.04;
          if (p.x > proteinRight) p.vx -= 0.04;

          const surface = p.localSurface || this.surfaceY;
          if (p.y >= surface && p.vy > 0) {
            p.y = surface - Math.random() * 1.2;
            if (Math.abs(p.vy) < 0.3 || Math.random() < 0.4) {
              p.vy = 0;
              p.vx *= 0.35;
              p.settled = true;
              p.spin *= 0.15;
            } else {
              p.vy *= -0.1 - Math.random() * 0.08;
              p.vx += (Math.random() - 0.5) * 0.55;
            }

            if (
              splashCount < splashBudget &&
              Math.random() > 0.78 &&
              alive.length + this.particles.length - i < maxParticles
            ) {
              const dust = this.createProtein(true);
              dust.x = p.x + (Math.random() - 0.5) * 8;
              dust.y = surface - 2;
              dust.vx = (Math.random() - 0.5) * 0.9;
              dust.vy = -0.15 - Math.random() * 0.4;
              dust.maxLife = 40 + Math.random() * 40;
              dust.size = p.size * (0.3 + Math.random() * 0.3);
              dust.opacity = p.opacity * 0.45;
              dust.layer = "bg";
              dust.localSurface = surface;
              alive.push(dust);
              splashCount++;
            }
          }
        } else {
          p.vx *= 0.9;
          p.life += tScale * 0.4;
        }
      } else if (p.kind === "cocoa") {
        p.vy += 0.01 * tScale;
        p.vx *= p.drag;
        p.vy *= 0.994;
        p.vx += Math.sin(age * 0.09 + p.turbulence * 6) * 0.012 * p.turbulence;
        p.vy += Math.cos(age * 0.07 + p.x * 0.01) * 0.008 * p.turbulence;
        // Soft settle — fade as dust falls back toward the bowl
        if (p.localSurface && p.y > p.localSurface) {
          p.vy *= 0.82;
          p.vx *= 0.88;
          p.life += tScale * 0.5;
        }
      } else {
        p.vx += Math.sin(age * 0.04 + p.x * 0.006) * 0.005 * p.turbulence;
        p.vy += Math.cos(age * 0.035 + p.turbulence) * 0.0025;
        p.vx *= p.drag;
        p.vy *= p.drag;
        const gz = this.zones.gold;
        const top = this.height * gz.y - 10;
        const bot = this.height * (gz.y + gz.h) + 10;
        if (p.y < top) p.y = bot;
        if (p.y > bot) p.y = top;
      }

      const zoom = this.cameraZoom || 1;
      p.x += p.vx * tScale * 16 * zoom;
      p.y += p.vy * tScale * 16 * zoom;
      p.rotation += p.spin * step;

      const inBounds =
        p.x > -40 &&
        p.x < this.width + 40 &&
        p.y < this.height + 50 &&
        p.life < p.maxLife;

      if (inBounds) {
        alive.push(p);
      } else {
        this.release(p);
      }
    }

    if (alive.length > maxParticles) {
      const overflow = alive.splice(0, alive.length - maxParticles);
      for (const p of overflow) this.release(p);
    }
    this.particles = alive;
  }

  draw(ctx: CanvasRenderingContext2D) {
    ctx.clearRect(0, 0, this.width, this.height);
    ctx.globalCompositeOperation = "source-over";
    this.drawLayer(ctx, "bg");
    this.drawLayer(ctx, "mid");
    this.drawLayer(ctx, "fg");
  }

  private drawLayer(ctx: CanvasRenderingContext2D, layer: ParticleLayer) {
    for (let i = 0; i < this.particles.length; i++) {
      const p = this.particles[i];
      if (p.layer !== layer) continue;

      const lifeFade = 1 - p.life / p.maxLife;
      const birth = Math.min(1, p.life / 10);
      const alpha = Math.max(0, Math.min(1, lifeFade * birth * p.opacity));
      if (alpha < 0.02) continue;

      const rx = p.size;
      const ry = p.size * p.aspect;

      ctx.save();
      ctx.translate(p.x, p.y);
      ctx.rotate(p.rotation);
      ctx.globalAlpha = alpha;

      if (p.kind === "protein") {
        this.drawProteinGrain(ctx, rx, ry, p.tint);
      } else if (p.kind === "cocoa") {
        this.drawCocoaGrain(ctx, rx, ry, p.tint);
      } else {
        this.drawGoldSpeck(ctx, rx, ry, p);
      }

      ctx.restore();
    }
  }

  private drawProteinGrain(
    ctx: CanvasRenderingContext2D,
    rx: number,
    ry: number,
    tint: number,
  ) {
    const r = 244 + Math.floor(tint * 8);
    const g = 238 + Math.floor(tint * 6);
    const b = 224 + Math.floor(tint * 10);
    ctx.fillStyle = `rgb(${r},${g},${b})`;
    ctx.beginPath();
    ctx.ellipse(0, 0, rx, ry, 0, 0, Math.PI * 2);
    ctx.fill();

    if (rx > 1.6) {
      ctx.globalAlpha *= 0.3;
      ctx.fillStyle = "rgb(255,252,245)";
      ctx.beginPath();
      ctx.ellipse(-rx * 0.25, -ry * 0.3, rx * 0.32, ry * 0.25, 0, 0, Math.PI * 2);
      ctx.fill();
    }
  }

  private drawCocoaGrain(
    ctx: CanvasRenderingContext2D,
    rx: number,
    ry: number,
    tint: number,
  ) {
    const deepR = 68 + Math.floor(tint * 28);
    const deepG = 34 + Math.floor(tint * 18);
    const deepB = 16 + Math.floor(tint * 10);
    ctx.fillStyle = `rgb(${deepR},${deepG},${deepB})`;
    ctx.beginPath();
    ctx.ellipse(0, 0, rx, ry, 0, 0, Math.PI * 2);
    ctx.fill();

    if (rx > 1.3) {
      const midR = 118 + Math.floor(tint * 30);
      const midG = 68 + Math.floor(tint * 22);
      const midB = 32 + Math.floor(tint * 12);
      ctx.globalAlpha *= 0.4;
      ctx.fillStyle = `rgb(${midR},${midG},${midB})`;
      ctx.beginPath();
      ctx.ellipse(rx * 0.15, -ry * 0.2, rx * 0.48, ry * 0.4, 0.3, 0, Math.PI * 2);
      ctx.fill();
    }
  }

  private drawGoldSpeck(
    ctx: CanvasRenderingContext2D,
    rx: number,
    ry: number,
    p: Particle,
  ) {
    const r = 205 + Math.floor(p.tint * 18);
    const g = 155 + Math.floor(p.tint * 14);
    const b = 68 + Math.floor(p.tint * 12);

    if (p.glow && rx > 0.85) {
      const grd = ctx.createRadialGradient(0, 0, 0, 0, 0, rx * 2.1);
      grd.addColorStop(0, `rgba(${r},${g},${b},0.4)`);
      grd.addColorStop(0.5, `rgba(${r},${g},${b},0.12)`);
      grd.addColorStop(1, `rgba(${r},${g},${b},0)`);
      ctx.fillStyle = grd;
      ctx.beginPath();
      ctx.arc(0, 0, rx * 2.1, 0, Math.PI * 2);
      ctx.fill();
    }

    ctx.fillStyle = `rgb(${r},${g},${b})`;
    ctx.beginPath();
    ctx.ellipse(0, 0, rx, ry * 0.85, 0, 0, Math.PI * 2);
    ctx.fill();
  }
}
