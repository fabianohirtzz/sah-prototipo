/* Fumaça em canvas 2D: um fio laminar saindo da brasa que se abre em
   volutas turbulentas, mais uma névoa ambiente bem sutil. */
(function () {
  const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const DPR = Math.min(window.devicePixelRatio || 1, 2);

  // ruído suave barato (soma de senos) — suficiente para fumaça
  function noise(x, y, t) {
    return (
      Math.sin(x * 1.7 + t * 0.9 + Math.sin(y * 0.8 + t * 0.4) * 1.3) * 0.5 +
      Math.sin(y * 1.3 - t * 0.7 + x * 0.6) * 0.35 +
      Math.sin((x + y) * 2.9 + t * 1.6) * 0.15
    );
  }

  // sprite macio e irregular (vários blobs desfocados)
  function makeSprite(rgb, size = 128) {
    const c = document.createElement('canvas');
    c.width = c.height = size;
    const g = c.getContext('2d');
    for (let i = 0; i < 7; i++) {
      const x = size / 2 + (Math.random() - 0.5) * size * 0.28;
      const y = size / 2 + (Math.random() - 0.5) * size * 0.28;
      const r = size * (0.22 + Math.random() * 0.22);
      const grd = g.createRadialGradient(x, y, 0, x, y, r);
      grd.addColorStop(0, `rgba(${rgb},0.22)`);
      grd.addColorStop(0.45, `rgba(${rgb},0.08)`);
      grd.addColorStop(1, `rgba(${rgb},0)`);
      g.fillStyle = grd;
      g.beginPath(); g.arc(x, y, r, 0, Math.PI * 2); g.fill();
    }
    return c;
  }

  class Smoke {
    constructor(canvas, opts) {
      this.c = canvas;
      this.g = canvas.getContext('2d');
      this.o = Object.assign({
        rgb: '243,236,220', rate: 0.55, life: 260, rise: 0.75, spread: 1,
        filament: true, filamentHeight: 170, filamentAlpha: 0.42, puffAlpha: 1, scale: 1,
        ambient: false
      }, opts);
      this.sprites = [makeSprite(this.o.rgb), makeSprite(this.o.rgb), makeSprite(this.o.rgb)];
      this.p = [];
      this.t = Math.random() * 100;
      this.acc = 0;
      this.visible = false;
      this.resize();
      new ResizeObserver(() => this.resize()).observe(canvas);
      new IntersectionObserver((e) => { this.visible = e[0].isIntersecting; }, { rootMargin: '100px' }).observe(canvas);
      if (this.o.ambient) for (let i = 0; i < this.o.count; i++) this.spawnAmbient(true);
    }
    resize() {
      const r = this.c.getBoundingClientRect();
      this.w = r.width; this.h = r.height;
      this.c.width = Math.max(1, Math.round(r.width * DPR));
      this.c.height = Math.max(1, Math.round(r.height * DPR));
      this.g.setTransform(DPR, 0, 0, DPR, 0, 0);
    }
    spawn(src) {
      const s = this.o.scale;
      this.p.push({
        x: src.x + (Math.random() - 0.5) * 10 * s, y: src.y - this.o.filamentHeight * s * (0.45 + Math.random() * 0.45),
        vx: (Math.random() - 0.5) * 0.25, vy: -this.o.rise * (0.7 + Math.random() * 0.5),
        life: 0, max: this.o.life * (0.7 + Math.random() * 0.6),
        size: (8 + Math.random() * 10) * s, grow: (0.32 + Math.random() * 0.3) * s,
        rot: Math.random() * 6.28, vr: (Math.random() - 0.5) * 0.01,
        spr: this.sprites[(Math.random() * 3) | 0]
      });
    }
    spawnAmbient(initial) {
      const w = this.w, h = this.h;
      this.p.push({
        x: Math.random() * w, y: initial ? Math.random() * h : h + 200,
        vx: (Math.random() - 0.5) * 0.15, vy: -(0.12 + Math.random() * 0.22),
        life: initial ? Math.random() * 900 : 0, max: 1100 + Math.random() * 700,
        size: 220 + Math.random() * 320, grow: 0.12,
        rot: Math.random() * 6.28, vr: (Math.random() - 0.5) * 0.0015,
        spr: this.sprites[(Math.random() * 3) | 0]
      });
    }
    drawFilament(src) {
      const g = this.g, H = this.o.filamentHeight * this.o.scale, t = this.t + (this.k || 0) * 3.7;
      const strands = 3, seg = 60;
      for (let k = 0; k < strands; k++) {
        const pts = [];
        for (let i = 0; i <= seg; i++) {
          const f = i / seg;
          const amp = Math.pow(f, 1.7) * (16 + k * 7) * this.o.scale * this.o.spread;
          pts.push([
            src.x + Math.sin(f * 7.5 - t * 1.6 + k * 1.9) * amp +
              Math.sin(f * 15 - t * 2.3 + k) * amp * 0.28 +
              noise(f * 2, k, t * 0.6) * amp * 0.5,
            src.y - f * H
          ]);
        }
        const base = this.o.filamentAlpha * (k === 0 ? 1 : 0.45);
        const grad = g.createLinearGradient(0, src.y, 0, src.y - H);
        grad.addColorStop(0, `rgba(${this.o.rgb},0)`);
        grad.addColorStop(0.06, `rgba(${this.o.rgb},${base})`);
        grad.addColorStop(0.55, `rgba(${this.o.rgb},${base * 0.45})`);
        grad.addColorStop(1, `rgba(${this.o.rgb},0)`);
        const path = () => {
          g.beginPath(); g.moveTo(pts[0][0], pts[0][1]);
          for (let i = 1; i < pts.length - 1; i++) {
            const mx = (pts[i][0] + pts[i + 1][0]) / 2, my = (pts[i][1] + pts[i + 1][1]) / 2;
            g.quadraticCurveTo(pts[i][0], pts[i][1], mx, my);
          }
        };
        g.strokeStyle = grad;
        // véu largo e fio fino
        g.globalAlpha = 0.35; g.lineWidth = (5 + k * 2) * this.o.scale; path(); g.stroke();
        g.globalAlpha = 1; g.lineWidth = (1.1 + k * 0.5) * this.o.scale; path(); g.stroke();
      }
      g.globalAlpha = 1;
    }
    step(src) {
      if (!this.visible || !this.w) return;
      const g = this.g;
      this.t += 0.016;
      g.clearRect(0, 0, this.w, this.h);
      g.lineCap = 'round';

      const srcs = src ? (Array.isArray(src) ? src : [src]) : [];
      if (!this.o.ambient && srcs.length) {
        this.acc += this.o.rate;
        while (this.acc >= 1) { this.spawn(srcs[(Math.random() * srcs.length) | 0]); this.acc -= 1; }
      } else if (this.o.ambient) {
        while (this.p.length < this.o.count) this.spawnAmbient(false);
      }

      for (let i = this.p.length - 1; i >= 0; i--) {
        const q = this.p[i];
        q.life++;
        const n = noise(q.x * 0.006, q.y * 0.006, this.t);
        q.vx += n * (this.o.ambient ? 0.004 : 0.045);
        q.vx *= 0.985;
        q.vy *= 0.997;
        q.vy -= this.o.ambient ? 0 : 0.0025;
        q.x += q.vx; q.y += q.vy;
        q.size += q.grow; q.rot += q.vr;
        const lf = q.life / q.max;
        if (lf >= 1 || q.y < -q.size) { this.p.splice(i, 1); continue; }
        // entra rápido, some devagar
        const a = Math.min(1, lf * 6) * Math.pow(1 - lf, 1.6) * this.o.puffAlpha;
        g.globalAlpha = a;
        g.save();
        g.translate(q.x, q.y); g.rotate(q.rot);
        g.drawImage(q.spr, -q.size / 2, -q.size / 2, q.size, q.size * 1.25);
        g.restore();
      }
      g.globalAlpha = 1;
      if (this.o.filament) srcs.forEach((p, i) => { this.k = i; this.drawFilament(p); });
    }
  }

  window.SAHSmoke = { Smoke, reduce };
})();
