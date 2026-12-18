import { useEffect, useRef } from 'react';
import { scrollState } from '../../context/Experience';
import { isMobile, prefersReducedMotion } from '../../lib/motion';

type Mode = 'petals' | 'dust';

type Props = {
  mode: Mode;
  /** Particles per 1000×1000 px of canvas. */
  density?: number;
  className?: string;
  /** Increment to fire a radial burst of petals from the centre. */
  burst?: number;
  /** Let ambient particles drift with the page's scroll velocity. */
  wind?: boolean;
  /** Share of petals drawn as whole marigold florets (0–1). */
  florets?: number;
};

type P = {
  x: number;
  y: number;
  vx: number;
  vy: number;
  r: number;
  rot: number;
  vr: number;
  sway: number;
  phase: number;
  color: string;
  alpha: number;
  life: number; // -1 = ambient (loops), otherwise frames left
  flip: number;
  floret: boolean;
};

const PETAL_COLORS = ['#c81d3a', '#e0414f', '#f08a24', '#f6b23a', '#f7d27a', '#b3122e', '#ffd8c2'];
const DUST_COLORS = ['#ffe8a8', '#f2cf7d', '#e2c27a', '#fff5d6'];

/**
 * Lightweight 2D-canvas particle field: rose & marigold petals drifting
 * down, or golden dust motes rising. Pauses itself when off-screen and is
 * disabled entirely for reduced-motion users.
 */
export function Particles({ mode, density = 30, className = '', burst = 0, wind = false, florets = 0.15 }: Props) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const burstRef = useRef<(n: number) => void>(() => {});

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas || prefersReducedMotion) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let w = 0;
    let h = 0;
    let raf = 0;
    let visible = true;
    const dpr = Math.min(window.devicePixelRatio || 1, 1.5);
    const parts: P[] = [];
    const mobile = isMobile();

    const make = (ambient: boolean, init = false): P => {
      const petals = mode === 'petals';
      return {
        x: Math.random() * w,
        y: init ? Math.random() * h : petals ? -20 : h + 10,
        vx: (Math.random() - 0.5) * 0.3,
        vy: petals ? 0.35 + Math.random() * 0.7 : -(0.15 + Math.random() * 0.45),
        r: petals ? 5 + Math.random() * 7 : 0.6 + Math.random() * 1.8,
        rot: Math.random() * Math.PI * 2,
        vr: (Math.random() - 0.5) * 0.03,
        sway: 0.3 + Math.random() * 0.9,
        phase: Math.random() * Math.PI * 2,
        color: (petals ? PETAL_COLORS : DUST_COLORS)[Math.floor(Math.random() * (petals ? PETAL_COLORS : DUST_COLORS).length)],
        alpha: petals ? 0.75 + Math.random() * 0.25 : 0.3 + Math.random() * 0.6,
        life: ambient ? -1 : 240,
        flip: Math.random() * Math.PI,
        floret: petals && Math.random() < florets,
      };
    };

    const resize = () => {
      const rect = canvas.getBoundingClientRect();
      w = rect.width;
      h = rect.height;
      canvas.width = Math.round(w * dpr);
      canvas.height = Math.round(h * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      const target = Math.round(((w * h) / 1_000_000) * density * (mobile ? 0.6 : 1));
      const ambient = parts.filter((p) => p.life === -1).length;
      for (let i = ambient; i < target; i++) parts.push(make(true, true));
    };

    burstRef.current = (n: number) => {
      for (let i = 0; i < n; i++) {
        const p = make(false);
        const a = Math.random() * Math.PI * 2;
        const s = 3 + Math.random() * 9;
        p.x = w / 2;
        p.y = h / 2;
        p.vx = Math.cos(a) * s;
        p.vy = Math.sin(a) * s - 2;
        p.r *= 1.2;
        parts.push(p);
      }
    };

    const drawFloret = (p: P) => {
      // A tiny marigold: a ruffled disc of overlapping petal dots.
      ctx.save();
      ctx.translate(p.x, p.y);
      ctx.rotate(p.rot);
      ctx.globalAlpha = p.alpha;
      const r = p.r * 0.75;
      ctx.fillStyle = '#e8731a';
      for (let i = 0; i < 10; i++) {
        const a = (Math.PI * 2 * i) / 10;
        ctx.beginPath();
        ctx.arc(Math.cos(a) * r * 0.62, Math.sin(a) * r * 0.62, r * 0.48, 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.fillStyle = '#f6b23a';
      ctx.beginPath();
      ctx.arc(0, 0, r * 0.62, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = '#9a3412';
      ctx.beginPath();
      ctx.arc(0, 0, r * 0.18, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();
    };

    const drawPetal = (p: P, t: number) => {
      if (p.floret) return drawFloret(p);
      ctx.save();
      ctx.translate(p.x, p.y);
      ctx.rotate(p.rot);
      // Fake 3-D tumbling by squashing one axis over time.
      ctx.scale(1, Math.abs(Math.cos(p.flip + t * 0.0016)) * 0.8 + 0.2);
      ctx.globalAlpha = p.alpha;
      ctx.fillStyle = p.color;
      ctx.beginPath();
      ctx.moveTo(0, -p.r);
      ctx.bezierCurveTo(p.r * 0.9, -p.r * 0.6, p.r * 0.7, p.r * 0.7, 0, p.r);
      ctx.bezierCurveTo(-p.r * 0.7, p.r * 0.7, -p.r * 0.9, -p.r * 0.6, 0, -p.r);
      ctx.fill();
      ctx.globalAlpha = p.alpha * 0.35;
      ctx.strokeStyle = '#fff';
      ctx.lineWidth = 0.5;
      ctx.beginPath();
      ctx.moveTo(0, -p.r * 0.7);
      ctx.lineTo(0, p.r * 0.7);
      ctx.stroke();
      ctx.restore();
    };

    // Pre-rendered glow sprites: one radial gradient per colour, drawn with
    // drawImage — far cheaper than canvas shadowBlur on every particle.
    const sprites = new Map<string, HTMLCanvasElement>();
    const sprite = (color: string) => {
      let c = sprites.get(color);
      if (!c) {
        c = document.createElement('canvas');
        c.width = c.height = 32;
        const g = c.getContext('2d')!;
        const grad = g.createRadialGradient(16, 16, 0, 16, 16, 16);
        grad.addColorStop(0, '#fffbea');
        grad.addColorStop(0.18, color);
        grad.addColorStop(0.45, `${color}55`);
        grad.addColorStop(1, `${color}00`);
        g.fillStyle = grad;
        g.fillRect(0, 0, 32, 32);
        sprites.set(color, c);
      }
      return c;
    };

    const drawDust = (p: P, t: number) => {
      const tw = 0.55 + 0.45 * Math.sin(t * 0.003 + p.phase);
      ctx.globalAlpha = p.alpha * tw;
      const s = p.r * 7;
      ctx.drawImage(sprite(p.color), p.x - s / 2, p.y - s / 2, s, s);
    };

    const tick = (t: number) => {
      if (!visible) {
        raf = 0;
        return; // the loop sleeps entirely while off-screen
      }
      raf = requestAnimationFrame(tick);
      ctx.clearRect(0, 0, w, h);
      for (let i = parts.length - 1; i >= 0; i--) {
        const p = parts[i];
        if (p.life > 0) {
          // Burst petals: drag + gravity.
          p.vx *= 0.975;
          p.vy = p.vy * 0.975 + 0.06;
          p.life--;
          p.alpha = Math.min(p.alpha, p.life / 60);
        }
        p.x += p.vx + Math.sin(t * 0.001 * p.sway + p.phase) * (mode === 'petals' ? 0.6 : 0.25);
        // Ambient particles are nudged by the scroll: scrolling down lifts them, up lets them fall.
        const gust = wind && p.life === -1 ? Math.max(-6, Math.min(6, scrollState.velocity)) * -0.35 : 0;
        p.y += p.vy + gust;
        if (wind && p.life === -1 && p.y < -40) p.y = h + 20;
        p.rot += p.vr;
        if (p.life === 0) {
          parts.splice(i, 1);
          continue;
        }
        if (p.life === -1) {
          if (mode === 'petals' && p.y > h + 20) Object.assign(p, make(true), { y: -20 });
          if (mode === 'dust' && p.y < -10) Object.assign(p, make(true), { y: h + 10 });
          if (p.x < -30) p.x = w + 20;
          if (p.x > w + 30) p.x = -20;
        }
        if (mode === 'petals') drawPetal(p, t);
        else drawDust(p, t);
      }
      ctx.globalAlpha = 1;
    };

    resize();
    raf = requestAnimationFrame(tick);
    const ro = new ResizeObserver(resize);
    ro.observe(canvas);
    const io = new IntersectionObserver(
      ([e]) => {
        visible = e.isIntersecting;
        if (visible && !raf) raf = requestAnimationFrame(tick);
      },
      { rootMargin: '100px' },
    );
    io.observe(canvas);
    return () => {
      cancelAnimationFrame(raf);
      ro.disconnect();
      io.disconnect();
    };
  }, [mode, density]);

  useEffect(() => {
    if (burst > 0) burstRef.current(isMobile() ? 60 : 120);
  }, [burst]);

  if (prefersReducedMotion) return null;
  return <canvas ref={canvasRef} className={`pointer-events-none ${className}`} aria-hidden="true" />;
}
