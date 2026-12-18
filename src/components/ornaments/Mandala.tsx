import { memo } from 'react';

type Props = {
  className?: string;
  color?: string;
  /** Line weight multiplier for large renders. */
  weight?: number;
  rings?: number;
  /** Mark rings as `.draw-path` so they can be pen-drawn with `drawPaths`. */
  draw?: boolean;
};

type Pt = [number, number];
const rot = ([x, y]: Pt, a: number): string => {
  const c = Math.cos(a);
  const s = Math.sin(a);
  return `${(x * c - y * s).toFixed(2)},${(x * s + y * c).toFixed(2)}`;
};

/** One petal (cubic) or pointed leaf (quadratic), rotated by `a`, as path data. */
function petalPath(kind: string, r1: number, r2: number, w: number, a: number) {
  if (kind === 'petal') {
    const m = r1 + (r2 - r1) * 0.35;
    const n = r2 - (r2 - r1) * 0.15;
    return (
      `M${rot([0, -r1], a)}C${rot([w, -m], a)} ${rot([w * 0.6, -n], a)} ${rot([0, -r2], a)}` +
      `C${rot([-w * 0.6, -n], a)} ${rot([-w, -m], a)} ${rot([0, -r1], a)}Z`
    );
  }
  const mid = -(r1 + r2) / 2;
  return `M${rot([0, -r1], a)}Q${rot([w, mid], a)} ${rot([0, -r2], a)}Q${rot([-w, mid], a)} ${rot([0, -r1], a)}Z`;
}

const RINGS = [
  { n: 8, r1: 6, r2: 22, w: 7, kind: 'petal' },
  { n: 16, r1: 24, r2: 40, w: 5, kind: 'pointed' },
  { n: 16, r1: 42, r2: 64, w: 9, kind: 'petal' },
  { n: 32, r1: 66, r2: 78, w: 3.5, kind: 'pointed' },
  { n: 24, r1: 80, r2: 104, w: 11, kind: 'petal' },
  { n: 48, r1: 106, r2: 116, w: 2.6, kind: 'pointed' },
  { n: 36, r1: 118, r2: 142, w: 9, kind: 'petal' },
];

// Path data is identical for every instance, so it is computed once.
const RING_PATHS = RINGS.map((d, ri) =>
  Array.from({ length: d.n }, (_, i) => petalPath(d.kind, d.r1, d.r2, d.w, ((360 / d.n) * i + (ri % 2 ? 180 / d.n : 0)) * (Math.PI / 180))).join(''),
);

/**
 * Procedurally generated temple mandala. Each ring of petals is a single
 * path and each beaded ring a single dotted stroke, so even a dozen large
 * mandalas stay light to render.
 */
export const Mandala = memo(function Mandala({ className, color = 'currentColor', weight = 1, rings = 7, draw = false }: Props) {
  const sw = 0.6 * weight;
  const defs = RINGS.slice(0, rings);
  const max = defs[defs.length - 1].r2 + 4;
  const dot = 1.1 * weight + 0.5;
  return (
    <svg className={className} viewBox={`${-max} ${-max} ${max * 2} ${max * 2}`} aria-hidden="true">
      <circle r={3} fill={color} />
      {defs.map((d, ri) => {
        const r = d.r2 + 1;
        const circ = 2 * Math.PI * r;
        return (
          <g key={ri}>
            <path d={RING_PATHS[ri]} fill="none" stroke={color} strokeWidth={sw} className={draw ? 'draw-path' : undefined} pathLength={draw ? 1 : undefined} />
            {/* Beaded ring: round caps on a zero-length dash pattern draw evenly spaced dots. */}
            <circle
              r={r}
              fill="none"
              stroke={color}
              strokeWidth={dot}
              strokeLinecap="round"
              strokeDasharray={`0 ${(circ / (d.n * 2)).toFixed(3)}`}
              className={draw ? 'mandala-dots' : undefined}
            />
            <circle r={r} fill="none" stroke={color} strokeWidth={sw * 0.5} opacity={0.6} />
          </g>
        );
      })}
    </svg>
  );
});
